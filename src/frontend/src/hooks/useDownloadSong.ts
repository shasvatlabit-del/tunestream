import { createActor } from "@/backend";
import { saveSongBlob } from "@/lib/indexedDb";
import { useDownloadsStore } from "@/store/downloadsStore";
import type { PlayerSong } from "@/store/playerStore";
import { useActor } from "@caffeineai/core-infrastructure";
import { useCallback, useRef, useState } from "react";

/**
 * Returns a function to download a song's audio blob into IndexedDB.
 * Tracks per-song download progress (0-100).
 */
export function useDownloadSong() {
  const { actor } = useActor(createActor);
  const { addDownload, setDownloading, isDownloaded } = useDownloadsStore();
  const [progress, setProgress] = useState<Record<string, number>>({});
  const actorRef = useRef(actor);
  actorRef.current = actor;

  const downloadSong = useCallback(
    async (song: PlayerSong) => {
      if (isDownloaded(song.videoId)) return;
      const a = actorRef.current;
      if (!a) return;

      setDownloading(song.videoId, true);
      setProgress((p) => ({ ...p, [song.videoId]: 0 }));

      try {
        // 1. Get stream URL from backend
        const result = await a.getStreamUrl(song.videoId);
        if (!result?.url) throw new Error("No stream URL");

        setProgress((p) => ({ ...p, [song.videoId]: 10 }));

        // 2. Fetch the audio blob with progress tracking
        const response = await fetch(result.url);
        if (!response.ok) throw new Error(`Fetch failed: ${response.status}`);

        const contentLength = response.headers.get("Content-Length");
        const total = contentLength ? Number.parseInt(contentLength, 10) : 0;
        const reader = response.body?.getReader();
        if (!reader) throw new Error("No readable stream");

        const chunks: Uint8Array<ArrayBuffer>[] = [];
        let received = 0;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.length;
          if (total > 0) {
            const pct = Math.round(10 + (received / total) * 85);
            setProgress((p) => ({ ...p, [song.videoId]: pct }));
          } else {
            // Unknown size — pulse between 10-90
            setProgress((p) => ({
              ...p,
              [song.videoId]: Math.min(90, (p[song.videoId] ?? 10) + 5),
            }));
          }
        }

        setProgress((p) => ({ ...p, [song.videoId]: 95 }));

        const blob = new Blob(chunks as unknown as BlobPart[], {
          type: "audio/mpeg",
        });
        await saveSongBlob(song.videoId, blob);

        addDownload(song, blob.size);
        setProgress((p) => ({ ...p, [song.videoId]: 100 }));

        // Clean up progress after a moment
        setTimeout(() => {
          setProgress((p) => {
            const next = { ...p };
            delete next[song.videoId];
            return next;
          });
        }, 1200);
      } catch (err) {
        console.error("Download failed:", err);
        setProgress((p) => {
          const next = { ...p };
          delete next[song.videoId];
          return next;
        });
      } finally {
        setDownloading(song.videoId, false);
      }
    },
    [addDownload, setDownloading, isDownloaded],
  );

  return { downloadSong, progress };
}
