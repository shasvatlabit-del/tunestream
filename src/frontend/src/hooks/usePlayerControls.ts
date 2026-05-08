import { createActor } from "@/backend";
import { audioEngine } from "@/lib/audioEngine";
import { useLibraryStore } from "@/store/libraryStore";
import { usePlayerStore } from "@/store/playerStore";
import type { PlayerSong } from "@/store/playerStore";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useRef } from "react";

export function usePlayerControls() {
  const store = usePlayerStore();
  const { addToRecent } = useLibraryStore();
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  // Stable refs so audio engine callbacks don't need deps
  const storeRef = useRef(store);
  const actorRef = useRef(actor);
  const addToRecentRef = useRef(addToRecent);
  const queryClientRef = useRef(queryClient);

  useEffect(() => {
    storeRef.current = store;
  });
  useEffect(() => {
    actorRef.current = actor;
  });
  useEffect(() => {
    addToRecentRef.current = addToRecent;
  });
  useEffect(() => {
    queryClientRef.current = queryClient;
  });

  const playSong = useCallback(
    async (song: PlayerSong) => {
      const s = storeRef.current;
      const a = actorRef.current;
      s.setCurrentSong(song);
      s.setIsLoading(true);
      s.setIsPlaying(false);
      addToRecentRef.current(song);
      audioEngine.updateMediaSession(song);

      const cached = queryClientRef.current.getQueryData<{ url: string }>([
        "stream-url",
        song.videoId,
      ]);
      const url = song.streamUrl ?? cached?.url;

      if (url) {
        audioEngine.setSource(url);
        audioEngine.setVolume(s.volume);
        try {
          await audioEngine.play();
          s.setIsPlaying(true);
        } catch (e) {
          console.error("Play failed:", e);
          s.setIsPlaying(false);
        }
        s.setIsLoading(false);
        return;
      }

      if (!a) {
        s.setIsLoading(false);
        return;
      }
      try {
        const result = await a.getStreamUrl(song.videoId);
        if (!result) throw new Error("No stream URL returned");
        queryClientRef.current.setQueryData(
          ["stream-url", song.videoId],
          result,
        );
        audioEngine.setSource(result.url);
        audioEngine.setVolume(s.volume);
        await audioEngine.play();
        s.setIsPlaying(true);
      } catch (e) {
        console.error("Failed to get stream:", e);
        s.setIsPlaying(false);
      } finally {
        s.setIsLoading(false);
      }
    },
    [], // playSong is stable — all state accessed via refs
  );

  const playSongRef = useRef(playSong);
  useEffect(() => {
    playSongRef.current = playSong;
  });

  // Wire up audio engine events once
  useEffect(() => {
    audioEngine.onTimeUpdate((currentTime, duration) => {
      storeRef.current.setCurrentTime(currentTime);
      if (duration && duration !== storeRef.current.duration)
        storeRef.current.setDuration(duration);
      audioEngine.updateMediaSessionPosition();
    });

    audioEngine.onLoadStart(() => storeRef.current.setIsLoading(true));
    audioEngine.onCanPlay(() => storeRef.current.setIsLoading(false));

    audioEngine.onEnded(async () => {
      const s = storeRef.current;
      const next = s.playNext();
      if (next) {
        playSongRef.current(next);
        return;
      }
      // Smart autoplay: fetch recommendations and extend the queue
      if (s.autoplay && s.currentSong) {
        const a = actorRef.current;
        if (!a) {
          s.setIsPlaying(false);
          return;
        }
        try {
          const song = s.currentSong;
          const keywords = [
            song.channelTitle ?? "",
            (song as unknown as Record<string, string>).genre ?? "",
          ]
            .filter(Boolean)
            .join(" ");
          const recs = await a.getRecommendations(
            song.title,
            song.channelTitle,
            keywords,
          );
          if (recs.length > 0) {
            const current = s.queue;
            const newSongs = recs.filter(
              (r) => !current.find((q) => q.videoId === r.videoId),
            );
            if (newSongs.length > 0) {
              const newQueue = [...current, ...newSongs];
              const nextAutoIdx = current.length; // first new song
              s.setQueue(newQueue, nextAutoIdx);
              playSongRef.current(newSongs[0]);
              return;
            }
          }
        } catch (e) {
          console.error("Autoplay recommendations failed:", e);
        }
      }
      s.setIsPlaying(false);
    });

    audioEngine.onError((err) => {
      console.error("Audio error:", err);
      storeRef.current.setIsLoading(false);
      storeRef.current.setIsPlaying(false);
    });

    audioEngine.setMediaSessionHandlers(
      () => resume(),
      () => pause(),
      () => {
        const next = storeRef.current.playNext();
        if (next) playSongRef.current(next);
      },
      () => {
        const prev = storeRef.current.playPrev();
        if (prev) playSongRef.current(prev);
      },
    );
  }, []);

  const resume = useCallback(async () => {
    try {
      await audioEngine.play();
      storeRef.current.setIsPlaying(true);
      if ("mediaSession" in navigator)
        navigator.mediaSession.playbackState = "playing";
    } catch (e) {
      console.error(e);
    }
  }, []);

  const pause = useCallback(() => {
    audioEngine.pause();
    storeRef.current.setIsPlaying(false);
    if ("mediaSession" in navigator)
      navigator.mediaSession.playbackState = "paused";
  }, []);

  const togglePlay = useCallback(async () => {
    if (storeRef.current.isPlaying) pause();
    else await resume();
  }, [pause, resume]);

  const seek = useCallback((time: number) => {
    audioEngine.seek(time);
    storeRef.current.setCurrentTime(time);
  }, []);

  const setVolume = useCallback((vol: number) => {
    audioEngine.setVolume(vol);
    storeRef.current.setVolume(vol);
  }, []);

  const playNext = useCallback(() => {
    const next = storeRef.current.playNext();
    if (next) playSongRef.current(next);
  }, []);

  const playPrev = useCallback(() => {
    const prev = storeRef.current.playPrev();
    if (prev) playSongRef.current(prev);
  }, []);

  return {
    playSong,
    togglePlay,
    seek,
    setVolume,
    playNext,
    playPrev,
    pause,
    resume,
  };
}
