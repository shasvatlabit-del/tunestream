import type { SearchResult } from "@/backend";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type RepeatMode = "off" | "one" | "all";

export interface PlayerSong extends SearchResult {
  streamUrl?: string;
}

interface PlayerState {
  currentSong: PlayerSong | null;
  isPlaying: boolean;
  queue: PlayerSong[];
  queueIndex: number;
  repeat: RepeatMode;
  shuffle: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  isLoading: boolean;
  isFullscreen: boolean;
  autoplay: boolean;
  removeFromQueue: (index: number) => void;
  moveQueueItem: (fromIndex: number, toIndex: number) => void;

  setCurrentSong: (song: PlayerSong | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setQueue: (queue: PlayerSong[], index?: number) => void;
  addToQueue: (song: PlayerSong) => void;
  setQueueIndex: (index: number) => void;
  setRepeat: (repeat: RepeatMode) => void;
  toggleShuffle: () => void;
  setVolume: (volume: number) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  setIsLoading: (loading: boolean) => void;
  setIsFullscreen: (fullscreen: boolean) => void;
  setAutoplay: (autoplay: boolean) => void;
  toggleAutoplay: () => void;
  playNext: () => PlayerSong | null;
  playPrev: () => PlayerSong | null;
}

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => ({
      currentSong: null,
      isPlaying: false,
      queue: [],
      queueIndex: 0,
      repeat: "off",
      shuffle: false,
      volume: 0.8,
      currentTime: 0,
      duration: 0,
      isLoading: false,
      isFullscreen: false,
      autoplay: true,

      setCurrentSong: (song) => set({ currentSong: song, currentTime: 0 }),
      setIsPlaying: (isPlaying) => set({ isPlaying }),
      setQueue: (queue, index = 0) => set({ queue, queueIndex: index }),
      addToQueue: (song) => set((s) => ({ queue: [...s.queue, song] })),
      setQueueIndex: (queueIndex) => set({ queueIndex }),
      setRepeat: (repeat) => set({ repeat }),
      toggleShuffle: () => set((s) => ({ shuffle: !s.shuffle })),
      setVolume: (volume) => set({ volume }),
      setCurrentTime: (currentTime) => set({ currentTime }),
      setDuration: (duration) => set({ duration }),
      setIsLoading: (isLoading) => set({ isLoading }),
      setIsFullscreen: (isFullscreen) => set({ isFullscreen }),
      setAutoplay: (autoplay) => set({ autoplay }),
      toggleAutoplay: () => set((s) => ({ autoplay: !s.autoplay })),

      removeFromQueue: (index) =>
        set((s) => {
          const newQueue = s.queue.filter((_, i) => i !== index);
          const newIndex =
            index < s.queueIndex
              ? s.queueIndex - 1
              : Math.min(s.queueIndex, newQueue.length - 1);
          return { queue: newQueue, queueIndex: Math.max(0, newIndex) };
        }),

      moveQueueItem: (fromIndex, toIndex) =>
        set((s) => {
          if (
            fromIndex === toIndex ||
            fromIndex < 0 ||
            toIndex < 0 ||
            fromIndex >= s.queue.length ||
            toIndex >= s.queue.length
          )
            return {};
          const newQueue = [...s.queue];
          const [item] = newQueue.splice(fromIndex, 1);
          newQueue.splice(toIndex, 0, item);
          // Keep playing the same song by following it
          let newIndex = s.queueIndex;
          if (fromIndex === s.queueIndex) {
            newIndex = toIndex;
          } else if (fromIndex < s.queueIndex && toIndex >= s.queueIndex) {
            newIndex = s.queueIndex - 1;
          } else if (fromIndex > s.queueIndex && toIndex <= s.queueIndex) {
            newIndex = s.queueIndex + 1;
          }
          return { queue: newQueue, queueIndex: newIndex };
        }),

      playNext: () => {
        const { queue, queueIndex, repeat, shuffle } = get();
        if (!queue.length) return null;
        if (repeat === "one") return queue[queueIndex] ?? null;
        let nextIndex: number;
        if (shuffle) {
          const available = queue
            .map((_, i) => i)
            .filter((i) => i !== queueIndex);
          nextIndex =
            available[Math.floor(Math.random() * available.length)] ?? 0;
        } else {
          nextIndex = queueIndex + 1;
          if (nextIndex >= queue.length) {
            if (repeat === "all") nextIndex = 0;
            else return null;
          }
        }
        set({
          queueIndex: nextIndex,
          currentSong: queue[nextIndex],
          currentTime: 0,
        });
        return queue[nextIndex] ?? null;
      },

      playPrev: () => {
        const { queue, queueIndex } = get();
        if (!queue.length) return null;
        const prevIndex = Math.max(0, queueIndex - 1);
        set({
          queueIndex: prevIndex,
          currentSong: queue[prevIndex],
          currentTime: 0,
        });
        return queue[prevIndex] ?? null;
      },
    }),
    {
      name: "tunestream-player",
      partialize: (s) => ({
        volume: s.volume,
        repeat: s.repeat,
        shuffle: s.shuffle,
        autoplay: s.autoplay,
        queue: s.queue,
        queueIndex: s.queueIndex,
      }),
    },
  ),
);
