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
import { cn } from "@/lib/utils";
import { useLibraryStore } from "@/store/libraryStore";
import { Link } from "@tanstack/react-router";
import { Heart, ListMusic, Music2, Play, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Tab = "playlists" | "favorites";

export default function LibraryPage() {
  const [tab, setTab] = useState<Tab>("playlists");
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");

  const { playlists, favoriteSongs, createPlaylist } = useLibraryStore();
  const { playSong } = usePlayerControls();

  const handleCreate = () => {
    if (newName.trim()) {
      createPlaylist(newName.trim());
      setNewName("");
      setShowCreate(false);
    }
  };

  const handlePlayFavorites = () => {
    if (favoriteSongs.length > 0) playSong(favoriteSongs[0]);
  };

  return (
    <div className="px-4 pt-14 pb-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold">Your Library</h1>
        {tab === "playlists" && (
          <Button
            size="sm"
            onClick={() => setShowCreate(true)}
            data-ocid="library.create_playlist_button"
          >
            <Plus className="w-4 h-4 mr-1" /> New
          </Button>
        )}
        {tab === "favorites" && favoriteSongs.length > 0 && (
          <Button
            size="sm"
            variant="ghost"
            onClick={handlePlayFavorites}
            data-ocid="library.play_favorites_button"
          >
            <Play className="w-4 h-4 mr-1 fill-current" /> Play All
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div
        className="flex gap-1 p-1 bg-muted/50 rounded-xl mb-6"
        role="tablist"
      >
        {(["playlists", "favorites"] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            data-ocid={`library.${t}_tab`}
            className={cn(
              "flex-1 py-2 text-xs font-semibold rounded-lg capitalize transition-smooth flex items-center justify-center gap-1.5",
              tab === t
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t === "playlists" ? (
              <>
                <ListMusic className="w-3.5 h-3.5" /> Playlists
              </>
            ) : (
              <>
                <Heart className="w-3.5 h-3.5" /> Favorites
              </>
            )}
          </button>
        ))}
      </div>

      {/* Playlists tab */}
      <AnimatePresence mode="wait">
        {tab === "playlists" && (
          <motion.div
            key="playlists"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            data-ocid="library.playlists_list"
          >
            {playlists.length === 0 ? (
              <EmptyState
                icon={<ListMusic className="w-12 h-12" />}
                title="No playlists yet — create one!"
                description="Organize your favorite songs into playlists"
                action={
                  <Button
                    size="sm"
                    onClick={() => setShowCreate(true)}
                    data-ocid="library.empty_create_button"
                  >
                    <Plus className="w-4 h-4 mr-1" /> Create Playlist
                  </Button>
                }
              />
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {playlists.map((pl, i) => (
                  <motion.div
                    key={pl.id}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: i * 0.06,
                      type: "spring",
                      stiffness: 300,
                      damping: 24,
                    }}
                    data-ocid={`library.playlist.item.${i + 1}`}
                  >
                    <Link
                      to="/playlist/$id"
                      params={{ id: pl.id }}
                      className="block group"
                    >
                      <div className="rounded-xl overflow-hidden bg-card border border-border hover:border-primary/40 transition-smooth hover:shadow-lg hover:shadow-primary/5">
                        {/* Cover art */}
                        <div className="relative aspect-square overflow-hidden bg-muted">
                          {pl.coverUrl ? (
                            <img
                              src={pl.coverUrl}
                              alt={pl.name}
                              className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Music2 className="w-10 h-10 text-muted-foreground/40" />
                            </div>
                          )}
                          <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
                            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
                              <Play className="w-5 h-5 text-primary-foreground fill-current translate-x-0.5" />
                            </div>
                          </div>
                        </div>
                        {/* Info */}
                        <div className="p-3">
                          <p className="text-sm font-semibold truncate">
                            {pl.name}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {pl.songs.length}{" "}
                            {pl.songs.length === 1 ? "song" : "songs"}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Favorites tab */}
        {tab === "favorites" && (
          <motion.div
            key="favorites"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            data-ocid="library.favorites_list"
          >
            {favoriteSongs.length === 0 ? (
              <EmptyState
                icon={<Heart className="w-12 h-12" />}
                title="No liked songs yet"
                description="Heart a song to save it here!"
              />
            ) : (
              <div className="space-y-1">
                {favoriteSongs.map((song, i) => (
                  <motion.div
                    key={song.videoId}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <SongCard song={song} index={i + 1} queue={favoriteSongs} />
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create playlist dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent
          data-ocid="library.create_playlist.dialog"
          className="sm:max-w-sm"
        >
          <DialogHeader>
            <DialogTitle>New Playlist</DialogTitle>
          </DialogHeader>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 pt-2"
          >
            <Input
              placeholder="Give it a name..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              autoFocus
              data-ocid="library.playlist_name_input"
            />
            <div className="flex gap-2 justify-end">
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setShowCreate(false);
                  setNewName("");
                }}
                data-ocid="library.create_playlist.cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleCreate}
                disabled={!newName.trim()}
                data-ocid="library.create_playlist.confirm_button"
              >
                Create
              </Button>
            </div>
          </motion.div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
