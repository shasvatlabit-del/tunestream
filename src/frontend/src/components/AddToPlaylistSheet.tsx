import { Button } from "@/components/ui/button";
import { useLibraryStore } from "@/store/libraryStore";
import type { PlayerSong } from "@/store/playerStore";
import { Check, ListPlus, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface AddToPlaylistSheetProps {
  song: PlayerSong;
  open: boolean;
  onClose: () => void;
}

export function AddToPlaylistSheet({
  song,
  open,
  onClose,
}: AddToPlaylistSheetProps) {
  const { playlists, createPlaylist, addToPlaylist } = useLibraryStore();
  const [newName, setNewName] = useState("");
  const [added, setAdded] = useState<string | null>(null);

  const handleAdd = (playlistId: string) => {
    addToPlaylist(playlistId, song);
    setAdded(playlistId);
    setTimeout(onClose, 700);
  };

  const handleCreate = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    const id = createPlaylist(trimmed);
    handleAdd(id);
    setNewName("");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          {/* Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 400, damping: 38 }}
            data-ocid="add_to_playlist.sheet"
            className="fixed bottom-0 left-0 right-0 z-[61] bg-card rounded-t-3xl shadow-2xl px-5 pt-4 pb-8 max-h-[70vh] flex flex-col"
          >
            {/* Handle + header */}
            <div className="w-10 h-1 rounded-full bg-border mx-auto mb-4" />
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-foreground">
                Add to Playlist
              </h3>
              <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center transition-smooth hover:bg-muted/80"
                data-ocid="add_to_playlist.close_button"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Create new */}
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="New playlist name…"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                className="flex-1 bg-muted border border-border rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
                data-ocid="add_to_playlist.new_name_input"
              />
              <Button
                type="button"
                size="sm"
                onClick={handleCreate}
                disabled={!newName.trim()}
                data-ocid="add_to_playlist.create_button"
              >
                <ListPlus className="w-4 h-4" />
              </Button>
            </div>

            {/* Existing playlists */}
            <div className="overflow-y-auto flex-1 space-y-1">
              {playlists.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-6">
                  No playlists yet — create one above.
                </p>
              ) : (
                playlists.map((pl) => (
                  <button
                    key={pl.id}
                    type="button"
                    onClick={() => handleAdd(pl.id)}
                    data-ocid="add_to_playlist.playlist_item"
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted/60 transition-smooth text-left"
                  >
                    {pl.coverUrl ? (
                      <img
                        src={pl.coverUrl}
                        alt={pl.name}
                        className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                        <ListPlus className="w-4 h-4 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {pl.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {pl.songs.length} songs
                      </p>
                    </div>
                    {added === pl.id && (
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    )}
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
