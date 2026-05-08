import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PlayerSong } from "./playerStore";

export interface DownloadedSong {
  song: PlayerSong;
  downloadedAt: number;
  size?: number; // bytes
}

interface DownloadsState {
  downloads: Record<string, DownloadedSong>; // videoId -> DownloadedSong
  downloading: Set<string>; // videoIds currently downloading

  addDownload: (song: PlayerSong, size?: number) => void;
  removeDownload: (videoId: string) => void;
  isDownloaded: (videoId: string) => boolean;
  isDownloading: (videoId: string) => boolean;
  setDownloading: (videoId: string, loading: boolean) => void;
  getDownloadedList: () => DownloadedSong[];
}

export const useDownloadsStore = create<DownloadsState>()(
  persist(
    (set, get) => ({
      downloads: {},
      downloading: new Set(),

      addDownload: (song, size) =>
        set((s) => ({
          downloads: {
            ...s.downloads,
            [song.videoId]: { song, downloadedAt: Date.now(), size },
          },
        })),

      removeDownload: (videoId) =>
        set((s) => {
          const next = { ...s.downloads };
          delete next[videoId];
          return { downloads: next };
        }),

      isDownloaded: (videoId) => !!get().downloads[videoId],

      isDownloading: (videoId) => get().downloading.has(videoId),

      setDownloading: (videoId, loading) =>
        set((s) => {
          const next = new Set(s.downloading);
          if (loading) next.add(videoId);
          else next.delete(videoId);
          return { downloading: next };
        }),

      getDownloadedList: () =>
        Object.values(get().downloads).sort(
          (a, b) => b.downloadedAt - a.downloadedAt,
        ),
    }),
    {
      name: "tunestream-downloads",
      partialize: (s) => ({ downloads: s.downloads }),
    },
  ),
);
