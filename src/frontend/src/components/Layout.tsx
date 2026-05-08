import { cn } from "@/lib/utils";
import { usePlayerStore } from "@/store/playerStore";
import { Outlet } from "@tanstack/react-router";
import { BottomNav } from "./BottomNav";
import { MiniPlayer } from "./MiniPlayer";
import { NowPlayingModal } from "./NowPlayingModal";

export function Layout() {
  const { currentSong } = usePlayerStore();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Main scrollable content */}
      <main
        className={cn(
          "flex-1 overflow-y-auto overflow-x-hidden",
          // Add bottom padding to account for mini-player + bottom nav
          currentSong ? "pb-36" : "pb-20",
        )}
      >
        <Outlet />
      </main>

      {/* Mini player — above bottom nav */}
      <MiniPlayer />

      {/* Bottom navigation */}
      <BottomNav />

      {/* Full-screen now playing modal */}
      <NowPlayingModal />
    </div>
  );
}
