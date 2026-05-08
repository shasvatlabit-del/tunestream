import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PlayerSong } from "./playerStore";

interface Playlist {
  id: string;
  name: string;
  songs: PlayerSong[];
  createdAt: number;
  coverUrl?: string;
}

interface LibraryState {
  playlists: Playlist[];
  favorites: string[]; // videoIds
  favoriteSongs: PlayerSong[]; // full song objects for display
  recentlyPlayed: PlayerSong[];

  addFavorite: (videoId: string) => void;
  addFavoriteWithMeta: (song: PlayerSong) => void;
  removeFavorite: (videoId: string) => void;
  isFavorite: (videoId: string) => boolean;

  addToRecent: (song: PlayerSong) => void;

  createPlaylist: (name: string) => string;
  deletePlaylist: (id: string) => void;
  renamePlaylist: (id: string, name: string) => void;
  addToPlaylist: (playlistId: string, song: PlayerSong) => void;
  removeFromPlaylist: (playlistId: string, videoId: string) => void;
  getPlaylist: (id: string) => Playlist | undefined;
}

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set, get) => ({
      playlists: [],
      favorites: [],
      favoriteSongs: [],
      recentlyPlayed: [],

      addFavorite: (videoId) =>
        set((s) => ({ favorites: [...new Set([...s.favorites, videoId])] })),

      addFavoriteWithMeta: (song) =>
        set((s) => ({
          favorites: [...new Set([...s.favorites, song.videoId])],
          favoriteSongs: s.favoriteSongs.find((f) => f.videoId === song.videoId)
            ? s.favoriteSongs
            : [...s.favoriteSongs, song],
        })),

      removeFavorite: (videoId) =>
        set((s) => ({
          favorites: s.favorites.filter((id) => id !== videoId),
          favoriteSongs: s.favoriteSongs.filter((f) => f.videoId !== videoId),
        })),

      isFavorite: (videoId) => get().favorites.includes(videoId),

      addToRecent: (song) =>
        set((s) => {
          const filtered = s.recentlyPlayed.filter(
            (r) => r.videoId !== song.videoId,
          );
          return { recentlyPlayed: [song, ...filtered].slice(0, 20) };
        }),

      createPlaylist: (name) => {
        const id = `playlist-${Date.now()}`;
        set((s) => ({
          playlists: [
            ...s.playlists,
            { id, name, songs: [], createdAt: Date.now() },
          ],
        }));
        return id;
      },
      deletePlaylist: (id) =>
        set((s) => ({ playlists: s.playlists.filter((p) => p.id !== id) })),
      renamePlaylist: (id, name) =>
        set((s) => ({
          playlists: s.playlists.map((p) => (p.id === id ? { ...p, name } : p)),
        })),
      addToPlaylist: (playlistId, song) =>
        set((s) => ({
          playlists: s.playlists.map((p) =>
            p.id === playlistId &&
            !p.songs.find((s) => s.videoId === song.videoId)
              ? {
                  ...p,
                  songs: [...p.songs, song],
                  coverUrl: p.coverUrl ?? song.thumbnailUrl,
                }
              : p,
          ),
        })),
      removeFromPlaylist: (playlistId, videoId) =>
        set((s) => ({
          playlists: s.playlists.map((p) =>
            p.id === playlistId
              ? { ...p, songs: p.songs.filter((s) => s.videoId !== videoId) }
              : p,
          ),
        })),
      getPlaylist: (id) => get().playlists.find((p) => p.id === id),
    }),
    { name: "tunestream-library" },
  ),
);

export type { Playlist };
