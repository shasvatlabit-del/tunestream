import { usePlayerControls } from "@/hooks/usePlayerControls";
import { cn } from "@/lib/utils";
import { usePlayerStore } from "@/store/playerStore";
import { Pause, Play, SkipForward } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

/** Compact 3-bar equalizer indicator */
function EqualizerMini({ active }: { active: boolean }) {
  return (
    <div className="flex items-end gap-px h-3" aria-hidden="true">
      {[0.5, 1, 0.7].map((h, i) => (
        <motion.div
          // biome-ignore lint/suspicious/noArrayIndexKey: static decorative bars
          key={i}
          className="w-0.5 rounded-full bg-primary"
          animate={
            active
              ? { scaleY: [1, 1 / h, 1], opacity: [0.8, 1, 0.8] }
              : { scaleY: 0.3, opacity: 0.4 }
          }
          style={{ height: "100%", originY: 1 }}
          transition={
            active
              ? {
                  duration: 0.5 + i * 0.2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: i * 0.1,
                }
              : { duration: 0.2 }
          }
        />
      ))}
    </div>
  );
}

export function MiniPlayer() {
  const {
    currentSong,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    queue,
    queueIndex,
    setIsFullscreen,
  } = usePlayerStore();
  const { togglePlay, playNext } = usePlayerControls();

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const upNextCount = Math.max(0, queue.length - queueIndex - 1);

  return (
    <AnimatePresence>
      {currentSong && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 35 }}
          data-ocid="mini_player"
          className="fixed bottom-16 left-0 right-0 z-30 px-2"
        >
          <div className="bg-card/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl shadow-background/80 overflow-hidden mx-auto max-w-lg">
            {/* Animated progress bar */}
            <div className="h-0.5 bg-border relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-primary"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: "linear" }}
              />
              {/* Shimmer while playing */}
              {isPlaying && (
                <motion.div
                  className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-primary-foreground/20 to-transparent"
                  animate={{ x: ["-4rem", "100vw"] }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                    repeatDelay: 1,
                  }}
                />
              )}
            </div>

            <div className="flex items-center gap-3 px-3 py-2">
              {/* Thumbnail */}
              <button
                type="button"
                onClick={() => setIsFullscreen(true)}
                className="flex-shrink-0 w-10 h-10 rounded-lg overflow-hidden relative"
                aria-label="Open full player"
                data-ocid="mini_player.expand_button"
              >
                <img
                  src={currentSong.thumbnailUrl}
                  alt={currentSong.title}
                  className="w-full h-full object-cover"
                />
                {isPlaying && (
                  <div className="absolute inset-0 bg-background/40 flex items-center justify-center">
                    <EqualizerMini active={isPlaying} />
                  </div>
                )}
              </button>

              {/* Info */}
              <button
                type="button"
                className="flex-1 min-w-0 text-left"
                onClick={() => setIsFullscreen(true)}
                aria-label="Open full player"
              >
                <p className="text-sm font-medium truncate text-foreground">
                  {currentSong.title}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {currentSong.channelTitle}
                </p>
              </button>

              {/* Controls */}
              <div className="flex items-center gap-1 flex-shrink-0">
                {/* Queue count badge */}
                {upNextCount > 0 && (
                  <button
                    type="button"
                    aria-label={`${upNextCount} songs in queue`}
                    onClick={() => {
                      setIsFullscreen(true);
                    }}
                    className="relative p-1.5 text-muted-foreground hover:text-foreground transition-smooth"
                    data-ocid="mini_player.queue_badge"
                  >
                    <span
                      className={cn(
                        "absolute -top-0.5 -right-0.5 min-w-[14px] h-3.5 px-0.5 rounded-full",
                        "bg-primary text-primary-foreground text-[9px] font-bold flex items-center justify-center",
                      )}
                    >
                      {upNextCount > 99 ? "99+" : upNextCount}
                    </span>
                    {/* invisible icon spacer */}
                    <span className="w-4 h-4 block" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  aria-label={isPlaying ? "Pause" : "Play"}
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center transition-smooth",
                    "bg-primary text-primary-foreground hover:bg-primary/90",
                  )}
                  data-ocid="mini_player.play_button"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  ) : isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current translate-x-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  aria-label="Next track"
                  onClick={(e) => {
                    e.stopPropagation();
                    playNext();
                  }}
                  className="p-1.5 text-muted-foreground hover:text-foreground transition-smooth"
                  data-ocid="mini_player.next_button"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
