import { EmptyState } from "@/components/EmptyState";
import { usePlayerControls } from "@/hooks/usePlayerControls";
import { deleteSongBlob, getSongBlob } from "@/lib/indexedDb";
import { useDownloadsStore } from "@/store/downloadsStore";
import type { DownloadedSong } from "@/store/downloadsStore";
import { usePlayerStore } from "@/store/playerStore";
import type { PlayerSong } from "@/store/playerStore";
import {
  Download,
  HardDrive,
  Loader2,
  Play,
  Trash2,
  WifiOff,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function DownloadedRow({
  item,
  index,
  onDelete,
}: {
  item: DownloadedSong;
  index: number;
  onDelete: (videoId: string) => void;
}) {
  const { song } = item;
  const { currentSong, isPlaying } = usePlayerStore();
  const { playSong } = usePlayerControls();
  const [playing, setPlaying] = useState(false);
  const isActive = currentSong?.videoId === song.videoId;

  const handlePlay = async () => {
    setPlaying(true);
    try {
      const blob = await getSongBlob(song.videoId);
      if (blob) {
        const blobUrl = URL.createObjectURL(blob);
        const offlineSong: PlayerSong = { ...song, streamUrl: blobUrl };
        await playSong(offlineSong);
      } else {
        await playSong(song);
      }
    } finally {
      setPlaying(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, height: 0 }}
      transition={{ duration: 0.25 }}
      data-ocid={`downloads.item.${index + 1}`}
      className={`flex items-center gap-3 p-3 rounded-xl transition-smooth hover:bg-secondary/50 ${
        isActive ? "bg-primary/10" : ""
      }`}
    >
      {/* Thumbnail */}
      <div className="relative flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden">
        <img
          src={song.thumbnailUrl}
          alt={song.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {isActive && isPlaying && (
          <div className="absolute inset-0 bg-primary/80 flex items-center justify-center">
            <div className="flex items-end gap-0.5 h-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-0.5 bg-white rounded-full animate-bounce"
                  style={{
                    height: `${5 + i * 3}px`,
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-semibold truncate leading-tight ${
            isActive ? "text-primary" : "text-foreground"
          }`}
        >
          {song.title}
        </p>
        <p className="text-xs text-muted-foreground truncate mt-0.5">
          {song.channelTitle}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span
            data-ocid={`downloads.offline_badge.${index + 1}`}
            className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-2 py-0.5"
          >
            <WifiOff className="w-2.5 h-2.5" />
            Offline
          </span>
          {item.size && (
            <span className="text-[10px] text-muted-foreground/70">
              {formatBytes(item.size)}
            </span>
          )}
          {song.duration && (
            <span className="text-[10px] text-muted-foreground/70">
              {song.duration}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <button
          type="button"
          data-ocid={`downloads.play_button.${index + 1}`}
          aria-label={`Play ${song.title} offline`}
          onClick={handlePlay}
          disabled={playing}
          className="w-9 h-9 rounded-full bg-primary/15 hover:bg-primary/25 flex items-center justify-center transition-smooth disabled:opacity-50"
        >
          {playing ? (
            <Loader2 className="w-4 h-4 text-primary animate-spin" />
          ) : (
            <Play className="w-4 h-4 text-primary fill-current translate-x-0.5" />
          )}
        </button>
        <button
          type="button"
          data-ocid={`downloads.delete_button.${index + 1}`}
          aria-label={`Delete ${song.title}`}
          onClick={() => onDelete(song.videoId)}
          className="w-9 h-9 rounded-full hover:bg-destructive/15 flex items-center justify-center transition-smooth group"
        >
          <Trash2 className="w-4 h-4 text-muted-foreground group-hover:text-destructive transition-smooth" />
        </button>
      </div>
    </motion.div>
  );
}

function ConfirmDialog({
  songTitle,
  onConfirm,
  onCancel,
}: {
  songTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-ocid="downloads.confirm_dialog"
      className="fixed inset-0 z-50 flex items-end justify-center bg-background/80 backdrop-blur-sm px-4 pb-8"
      onClick={onCancel}
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="w-full max-w-sm bg-card border border-border rounded-2xl p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-destructive/15 flex items-center justify-center flex-shrink-0">
            <Trash2 className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <h3 className="text-foreground font-display font-semibold">
              Delete Download
            </h3>
            <p className="text-muted-foreground text-xs">
              This will remove the offline file.
            </p>
          </div>
        </div>
        <p className="text-foreground/80 text-sm mb-5 line-clamp-2">
          {songTitle}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            data-ocid="downloads.cancel_button"
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl border border-border text-foreground text-sm font-semibold hover:bg-secondary/50 transition-smooth"
          >
            Cancel
          </button>
          <button
            type="button"
            data-ocid="downloads.confirm_button"
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl bg-destructive text-destructive-foreground text-sm font-semibold hover:opacity-90 transition-smooth"
          >
            Delete
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function DownloadsPage() {
  const { getDownloadedList, removeDownload } = useDownloadsStore();
  const [pendingDelete, setPendingDelete] = useState<DownloadedSong | null>(
    null,
  );

  const downloads = getDownloadedList();
  const totalSize = downloads.reduce((sum, d) => sum + (d.size ?? 0), 0);

  const handleDelete = (videoId: string) => {
    const item = downloads.find((d) => d.song.videoId === videoId);
    if (item) setPendingDelete(item);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    await deleteSongBlob(pendingDelete.song.videoId);
    removeDownload(pendingDelete.song.videoId);
    setPendingDelete(null);
  };

  return (
    <div className="min-h-full pb-6" data-ocid="downloads.page">
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-3"
        >
          <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center">
            <Download className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-foreground font-display text-xl font-bold">
              Downloads
            </h1>
            <p className="text-muted-foreground text-xs">
              Offline listening collection
            </p>
          </div>
        </motion.div>

        {/* Storage usage indicator */}
        {downloads.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            data-ocid="downloads.storage_indicator"
            className="mt-4 flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3"
          >
            <HardDrive className="w-5 h-5 text-primary flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-foreground text-sm font-semibold">
                {downloads.length} song{downloads.length !== 1 ? "s" : ""}{" "}
                downloaded
              </p>
              {totalSize > 0 && (
                <p className="text-muted-foreground text-xs mt-0.5">
                  ~{formatBytes(totalSize)} stored locally
                </p>
              )}
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-2 py-0.5">
              <WifiOff className="w-2.5 h-2.5" />
              Offline Ready
            </span>
          </motion.div>
        )}
      </div>

      {/* Downloads list */}
      {downloads.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          <EmptyState
            data-ocid="downloads.empty_state"
            icon={<Download className="w-12 h-12" />}
            title="No downloaded songs"
            description="Download songs to listen offline! Tap the download icon on any song."
          />
        </motion.div>
      ) : (
        <div className="px-4" data-ocid="downloads.list">
          <AnimatePresence mode="popLayout">
            {downloads.map((item, i) => (
              <DownloadedRow
                key={item.song.videoId}
                item={item}
                index={i}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Confirm Delete Dialog */}
      <AnimatePresence>
        {pendingDelete && (
          <ConfirmDialog
            songTitle={pendingDelete.song.title}
            onConfirm={confirmDelete}
            onCancel={() => setPendingDelete(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
