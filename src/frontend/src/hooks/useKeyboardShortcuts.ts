import { usePlayerControls } from "@/hooks/usePlayerControls";
import { usePlayerStore } from "@/store/playerStore";
import { useEffect, useRef } from "react";

/**
 * Global keyboard shortcuts for the player:
 *  Space       → play / pause
 *  ArrowLeft   → seek -5 s
 *  ArrowRight  → seek +5 s
 *  M           → toggle mute
 */
export function useKeyboardShortcuts() {
  const { togglePlay, seek, setVolume } = usePlayerControls();

  // Stable refs — read live store state without re-registering the listener
  const togglePlayRef = useRef(togglePlay);
  const seekRef = useRef(seek);
  const setVolumeRef = useRef(setVolume);

  useEffect(() => {
    togglePlayRef.current = togglePlay;
  });
  useEffect(() => {
    seekRef.current = seek;
  });
  useEffect(() => {
    setVolumeRef.current = setVolume;
  });

  // Ref for mute: remember pre-mute volume
  const premuteVolumeRef = useRef<number | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      // Don't fire when user is typing in an input / textarea / contenteditable
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      )
        return;

      const { currentSong, currentTime, duration, volume } =
        usePlayerStore.getState();
      if (!currentSong) return;

      switch (e.code) {
        case "Space": {
          e.preventDefault();
          togglePlayRef.current();
          break;
        }
        case "ArrowLeft": {
          e.preventDefault();
          seekRef.current(Math.max(0, currentTime - 5));
          break;
        }
        case "ArrowRight": {
          e.preventDefault();
          seekRef.current(Math.min(duration, currentTime + 5));
          break;
        }
        case "KeyM": {
          e.preventDefault();
          if (volume > 0) {
            premuteVolumeRef.current = volume;
            setVolumeRef.current(0);
          } else {
            setVolumeRef.current(premuteVolumeRef.current ?? 0.8);
            premuteVolumeRef.current = null;
          }
          break;
        }
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
}
