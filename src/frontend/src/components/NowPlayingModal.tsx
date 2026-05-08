import { Slider } from "@/components/ui/slider";
import { usePlayerControls } from "@/hooks/usePlayerControls";
import { useRecommendations } from "@/lib/backendApi";
import { cn } from "@/lib/utils";
import { useLibraryStore } from "@/store/libraryStore";
import { usePlayerStore } from "@/store/playerStore";
import {
  ChevronDown,
  Heart,
  ListMusic,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { AddToPlaylistSheet } from "./AddToPlaylistSheet";
import { QueuePanel } from "./QueuePanel";

function formatTime(secs: number): string {
  if (!secs || Number.isNaN(secs)) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Pulsing 3-bar equalizer while playing */
function EqualizerBars({ active }: { active: boolean }) {
  return (
    <div className="flex items-end gap-0.5 h-4" aria-hidden="true">
      {[0.4, 0.7, 0.55].map((height, i) => (
        <motion.div
          // biome-ignore lint/suspicious/noArrayIndexKey: static decorative bars
          key={i}
          className="w-1 rounded-full bg-primary"
          animate={
            active
              ? {
                  scaleY: [1, 1 / height, 1],
                  opacity: [0.9, 1, 0.9],
                }
              : { scaleY: 0.3, opacity: 0.4 }
          }
          style={{ height: `${height * 100}%`, originY: 1 }}
          transition={
            active
              ? {
                  duration: 0.6 + i * 0.15,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: i * 0.12,
                }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}

export function NowPlayingModal() {
  const {
    currentSong,
    isPlaying,
    isLoading,
    isFullscreen,
    currentTime,
    duration,
    repeat,
    shuffle,
    volume,
    autoplay,
    setIsFullscreen,
    setRepeat,
    toggleShuffle,
    toggleAutoplay,
  } = usePlayerStore();
  const { isFavorite, addFavorite, removeFavorite } = useLibraryStore();
  const { togglePlay, seek, setVolume, playNext, playPrev } =
    usePlayerControls();
  const [showQueue, setShowQueue] = useState(false);
  const [showPlaylistSheet, setShowPlaylistSheet] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [premuteVol, setPremuteVol] = useState(0.8);

  const favorited = currentSong ? isFavorite(currentSong.videoId) : false;
  const progress = duration > 0 ? currentTime / duration : 0;

  // Smart autoplay recommendations — pre-fetched while song plays
  const autoplayKeywords = currentSong?.channelTitle ?? "";
  const { data: recData } = useRecommendations(
    currentSong?.title ?? "",
    currentSong?.channelTitle ?? "",
    autoplayKeywords,
    autoplay && !!currentSong,
  );
  // recData kept in RQ cache — audioEngine onEnded handler reads it via actor
  void recData;

  const cycleRepeat = useCallback(() => {
    if (repeat === "off") setRepeat("all");
    else if (repeat === "all") setRepeat("one");
    else setRepeat("off");
  }, [repeat, setRepeat]);

  const handleVolumeToggle = useCallback(() => {
    if (isMuted || volume === 0) {
      setIsMuted(false);
      setVolume(premuteVol || 0.8);
    } else {
      setPremuteVol(volume);
      setIsMuted(true);
      setVolume(0);
    }
  }, [isMuted, volume, premuteVol, setVolume]);

  return (
    <AnimatePresence>
      {isFullscreen && currentSong && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", stiffness: 300, damping: 35 }}
          data-ocid="now_playing.modal"
          className="fixed inset-0 z-50 flex flex-col"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.18 0.05 142 / 0.5) 0%, oklch(0.09 0 0) 55%, oklch(0.09 0 0) 100%)",
          }}
        >
          {/* Blurred art background */}
          <div
            className="absolute inset-0 -z-10 opacity-20 blur-3xl scale-125"
            aria-hidden="true"
          >
            <img
              src={currentSong.thumbnailUrl}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          {/* Top bar */}
          <div className="flex items-center justify-between px-4 pt-12 pb-4 flex-shrink-0">
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close player"
              className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center transition-smooth hover:bg-muted"
              data-ocid="now_playing.close_button"
            >
              <ChevronDown className="w-5 h-5" />
            </button>
            <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
              Now Playing
            </span>
            <button
              type="button"
              onClick={() => setShowQueue(!showQueue)}
              aria-label="Toggle queue"
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-smooth",
                showQueue
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/50 hover:bg-muted",
              )}
              data-ocid="now_playing.queue_button"
            >
              <ListMusic className="w-5 h-5" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {showQueue ? (
              <QueuePanel key="queue" />
            ) : (
              <motion.div
                key="player"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col flex-1 px-6 gap-5 overflow-y-auto pb-4"
              >
                {/* Artwork */}
                <div className="flex-1 flex items-center justify-center min-h-0">
                  <motion.div
                    animate={{ scale: isPlaying ? 1 : 0.88 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="w-full max-w-[280px] aspect-square rounded-2xl overflow-hidden shadow-2xl shadow-background/80 ring-1 ring-border/40"
                  >
                    <img
                      src={currentSong.thumbnailUrl}
                      alt={currentSong.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>

                {/* Song info row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h2 className="text-xl font-display font-bold text-foreground truncate">
                        {currentSong.title}
                      </h2>
                      {isPlaying && <EqualizerBars active={isPlaying} />}
                    </div>
                    <p className="text-muted-foreground text-sm truncate">
                      {currentSong.channelTitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      type="button"
                      aria-label="Add to playlist"
                      onClick={() => setShowPlaylistSheet(true)}
                      className="p-2 text-muted-foreground hover:text-foreground transition-smooth"
                      data-ocid="now_playing.add_to_playlist_button"
                    >
                      <ListMusic className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label={
                        favorited ? "Remove from liked" : "Add to liked"
                      }
                      onClick={() =>
                        favorited
                          ? removeFavorite(currentSong.videoId)
                          : addFavorite(currentSong.videoId)
                      }
                      className="p-2 transition-smooth"
                      data-ocid="now_playing.favorite_button"
                    >
                      <Heart
                        className={cn(
                          "w-6 h-6",
                          favorited
                            ? "text-primary fill-primary"
                            : "text-muted-foreground",
                        )}
                      />
                    </button>
                  </div>
                </div>

                {/* Seekbar */}
                <div className="space-y-1.5">
                  <Slider
                    value={[progress * 100]}
                    min={0}
                    max={100}
                    step={0.1}
                    onValueChange={([v]) => seek((v / 100) * duration)}
                    className="w-full"
                    aria-label="Seek"
                    data-ocid="now_playing.seek_slider"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                {/* Main controls */}
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    aria-label={`Shuffle ${shuffle ? "on" : "off"}`}
                    onClick={toggleShuffle}
                    className={cn(
                      "p-2 rounded-full transition-smooth",
                      shuffle
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                    data-ocid="now_playing.shuffle_button"
                  >
                    <Shuffle className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    aria-label="Previous track"
                    onClick={playPrev}
                    className="p-2 text-foreground hover:text-primary transition-smooth"
                    data-ocid="now_playing.prev_button"
                  >
                    <SkipBack className="w-7 h-7" />
                  </button>

                  <button
                    type="button"
                    aria-label={isPlaying ? "Pause" : "Play"}
                    onClick={togglePlay}
                    className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30 hover:bg-primary/90 transition-smooth"
                    data-ocid="now_playing.play_button"
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    ) : isPlaying ? (
                      <Pause className="w-7 h-7 fill-current" />
                    ) : (
                      <Play className="w-7 h-7 fill-current translate-x-0.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    aria-label="Next track"
                    onClick={playNext}
                    className="p-2 text-foreground hover:text-primary transition-smooth"
                    data-ocid="now_playing.next_button"
                  >
                    <SkipForward className="w-7 h-7" />
                  </button>

                  <button
                    type="button"
                    aria-label={`Repeat: ${repeat}`}
                    onClick={cycleRepeat}
                    className={cn(
                      "p-2 rounded-full transition-smooth",
                      repeat !== "off"
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                    data-ocid="now_playing.repeat_button"
                  >
                    {repeat === "one" ? (
                      <Repeat1 className="w-5 h-5" />
                    ) : (
                      <Repeat className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {/* Volume */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label={volume === 0 || isMuted ? "Unmute" : "Mute"}
                    onClick={handleVolumeToggle}
                    className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-smooth"
                    data-ocid="now_playing.mute_button"
                  >
                    {volume === 0 || isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <Slider
                    value={[volume * 100]}
                    min={0}
                    max={100}
                    step={1}
                    onValueChange={([v]) => {
                      setIsMuted(v === 0);
                      setVolume(v / 100);
                    }}
                    className="flex-1"
                    aria-label="Volume"
                    data-ocid="now_playing.volume_slider"
                  />
                </div>

                {/* Autoplay toggle */}
                <div className="flex items-center justify-between pb-6">
                  <div className="flex items-center gap-2">
                    <Zap
                      className={cn(
                        "w-4 h-4 transition-smooth",
                        autoplay ? "text-primary" : "text-muted-foreground",
                      )}
                    />
                    <span className="text-sm text-muted-foreground">
                      Smart Autoplay
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={autoplay}
                    aria-label="Toggle smart autoplay"
                    onClick={toggleAutoplay}
                    data-ocid="now_playing.autoplay_toggle"
                    className={cn(
                      "relative w-11 h-6 rounded-full transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      autoplay ? "bg-primary" : "bg-muted",
                    )}
                  >
                    <motion.span
                      animate={{ x: autoplay ? 20 : 2 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 35,
                      }}
                      className="absolute top-1 w-4 h-4 rounded-full bg-background shadow-sm"
                    />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {showPlaylistSheet && currentSong && (
            <AddToPlaylistSheet
              song={currentSong}
              open={showPlaylistSheet}
              onClose={() => setShowPlaylistSheet(false)}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
