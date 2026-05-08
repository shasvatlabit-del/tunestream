import { EmptyState } from "@/components/EmptyState";
import { SongCard } from "@/components/SongCard";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { usePlayerControls } from "@/hooks/usePlayerControls";
import { useLibraryStore } from "@/store/libraryStore";
import { usePlayerStore } from "@/store/playerStore";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Clock,
  ListMusic,
  Pencil,
  Play,
  Shuffle,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

function formatDuration(raw: string): number {
  // Accepts "3:45" or "1:03:45"
  const parts = raw.split(":").map(Number);
  if (parts.length === 3)
    return (parts[0] ?? 0) * 3600 + (parts[1] ?? 0) * 60 + (parts[2] ?? 0);
  if (parts.length === 2) return (parts[0] ?? 0) * 60 + (parts[1] ?? 0);
  return 0;
}

function formatTotalDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m} min`;
}

export default function PlaylistPage() {
  const params = useParams({ strict: false }) as { id?: string };
  const id = params.id ?? "";
  const navigate = useNavigate();
  const { getPlaylist, renamePlaylist, deletePlaylist, removeFromPlaylist } =
    useLibraryStore();
  const { setQueue, toggleShuffle } = usePlayerStore();
  const { playSong } = usePlayerControls();

  const [showRename, setShowRename] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [renameName, setRenameName] = useState("");

  const playlist = getPlaylist(id);

  if (!playlist) {
    return (
      <div className="px-4 pt-14">
        <button
          type="button"
          onClick={() => navigate({ to: "/library" })}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Library
        </button>
        <EmptyState
          icon={<ListMusic className="w-12 h-12" />}
          title="Playlist not found"
          description="This playlist may have been deleted"
        />
      </div>
    );
  }

  const totalSeconds = playlist.songs.reduce(
    (acc, s) => acc + (s.duration ? formatDuration(s.duration) : 0),
    0,
  );

  const handlePlayAll = () => {
    if (playlist.songs.length === 0) return;
    setQueue(playlist.songs, 0);
    playSong(playlist.songs[0]);
  };

  const handleShuffle = () => {
    if (playlist.songs.length === 0) return;
    const idx = Math.floor(Math.random() * playlist.songs.length);
    setQueue(playlist.songs, idx);
    toggleShuffle();
    playSong(playlist.songs[idx]);
  };

  const handleRenameOpen = () => {
    setRenameName(playlist.name);
    setShowRename(true);
  };

  const handleRenameConfirm = () => {
    if (renameName.trim()) {
      renamePlaylist(id, renameName.trim());
      setShowRename(false);
    }
  };

  const handleDeleteConfirm = () => {
    deletePlaylist(id);
    navigate({ to: "/library" });
  };

  return (
    <div className="pb-4">
      {/* Hero header */}
      <div
        className="px-4 pt-14 pb-8"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.18 0.04 142 / 0.5) 0%, oklch(0.09 0 0) 100%)",
        }}
      >
        <button
          type="button"
          onClick={() => navigate({ to: "/library" })}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth mb-6"
          data-ocid="playlist.back_button"
        >
          <ArrowLeft className="w-4 h-4" />
          Library
        </button>

        <div className="flex items-end gap-4">
          <div className="w-28 h-28 rounded-2xl bg-muted flex items-center justify-center overflow-hidden shadow-xl flex-shrink-0">
            {playlist.coverUrl ? (
              <img
                src={playlist.coverUrl}
                alt={playlist.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <ListMusic className="w-10 h-10 text-muted-foreground" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              Playlist
            </p>
            <h1 className="text-2xl font-display font-bold truncate">
              {playlist.name}
            </h1>
            <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
              <span>
                {playlist.songs.length}{" "}
                {playlist.songs.length === 1 ? "song" : "songs"}
              </span>
              {totalSeconds > 0 && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatTotalDuration(totalSeconds)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Actions row */}
        <div className="flex gap-2 mt-5">
          <Button
            onClick={handlePlayAll}
            disabled={playlist.songs.length === 0}
            className="flex-1"
            data-ocid="playlist.play_all_button"
          >
            <Play className="w-4 h-4 mr-2 fill-current" />
            Play All
          </Button>
          <Button
            variant="outline"
            onClick={handleShuffle}
            disabled={playlist.songs.length === 0}
            className="flex-1"
            data-ocid="playlist.shuffle_button"
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Shuffle
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleRenameOpen}
            aria-label="Rename playlist"
            data-ocid="playlist.edit_button"
            className="flex-shrink-0"
          >
            <Pencil className="w-4 h-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setShowDelete(true)}
            aria-label="Delete playlist"
            data-ocid="playlist.delete_button"
            className="flex-shrink-0 text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Song list */}
      <div className="px-4">
        {playlist.songs.length === 0 ? (
          <EmptyState
            icon={<ListMusic className="w-12 h-12" />}
            title="Playlist is empty"
            description="Add songs from search or trending to this playlist"
          />
        ) : (
          <div className="space-y-1">
            {playlist.songs.map((song, i) => (
              <motion.div
                key={song.videoId}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
              >
                <SongCard
                  song={song}
                  index={i + 1}
                  queue={playlist.songs}
                  onRemoveFromPlaylist={(videoId) =>
                    removeFromPlaylist(id, videoId)
                  }
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Rename dialog */}
      <Dialog open={showRename} onOpenChange={setShowRename}>
        <DialogContent
          className="sm:max-w-sm"
          data-ocid="playlist.rename.dialog"
        >
          <DialogHeader>
            <DialogTitle>Rename Playlist</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <Input
              value={renameName}
              onChange={(e) => setRenameName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleRenameConfirm()}
              autoFocus
              data-ocid="playlist.rename_input"
            />
            <div className="flex gap-2 justify-end">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setShowRename(false)}
                data-ocid="playlist.rename.cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleRenameConfirm}
                disabled={!renameName.trim()}
                data-ocid="playlist.rename.confirm_button"
              >
                Save
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation dialog */}
      <Dialog open={showDelete} onOpenChange={setShowDelete}>
        <DialogContent
          className="sm:max-w-sm"
          data-ocid="playlist.delete.dialog"
        >
          <DialogHeader>
            <DialogTitle>Delete Playlist?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground pt-1">
            Are you sure you want to delete <strong>{playlist.name}</strong>?
            This cannot be undone.
          </p>
          <div className="flex gap-2 justify-end pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setShowDelete(false)}
              data-ocid="playlist.delete.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDeleteConfirm}
              data-ocid="playlist.delete.confirm_button"
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
