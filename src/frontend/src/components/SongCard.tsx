import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDownloadSong } from "@/hooks/useDownloadSong";
import { usePlayerControls } from "@/hooks/usePlayerControls";
import { cn } from "@/lib/utils";
import { useDownloadsStore } from "@/store/downloadsStore";
import { useLibraryStore } from "@/store/libraryStore";
import { usePlayerStore } from "@/store/playerStore";
import type { PlayerSong } from "@/store/playerStore";
import {
  ArrowDownToLine,
  CheckCircle2,
  Download,
  Heart,
  ListMinus,
  ListPlus,
  Loader2,
  MoreVertical,
  Play,
} from "lucide-react";
import type { MouseEvent } from "react";

interface SongCardProps {
  song: PlayerSong;
  index?: number;
  queue?: PlayerSong[];
  variant?: "row" | "grid";
  className?: string;
  onRemoveFromPlaylist?: (videoId: string) => void;
}

export function SongCard({
  song,
  index,
  queue,
  variant = "row",
  className,
  onRemoveFromPlaylist,
}: SongCardProps) {
  const {
    addFavoriteWithMeta,
    removeFavorite,
    isFavorite,
    playlists,
    addToPlaylist,
  } = useLibraryStore();
  const { isDownloaded, isDownloading } = useDownloadsStore();
  const { currentSong, isPlaying, setQueue } = usePlayerStore();
  const { playSong } = usePlayerControls();
  const { downloadSong, progress } = useDownloadSong();

  const isCurrentSong = currentSong?.videoId === song.videoId;
  const favorited = isFavorite(song.videoId);
  const downloaded = isDownloaded(song.videoId);
  const downloading = isDownloading(song.videoId);

  const handleToggleFavorite = (e?: MouseEvent) => {
    e?.stopPropagation();
    if (favorited) removeFavorite(song.videoId);
    else addFavoriteWithMeta(song);
  };

  const handlePlay = () => {
    if (queue) {
      const idx = queue.findIndex((s) => s.videoId === song.videoId);
      setQueue(queue, idx >= 0 ? idx : 0);
    }
    playSong(song);
  };

  if (variant === "grid") {
    return (
      <button
        type="button"
        data-ocid={`song.item.${index ?? 0}`}
        className={cn(
          "group relative rounded-xl overflow-hidden bg-card border border-border cursor-pointer transition-smooth hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 text-left w-full",
          isCurrentSong && "border-primary/60 ring-1 ring-primary/30",
          className,
        )}
        onClick={handlePlay}
      >
        <div className="relative aspect-square overflow-hidden">
          <img
            src={song.thumbnailUrl}
            alt={song.title}
            className="w-full h-full object-cover transition-smooth group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
              <Play className="w-5 h-5 text-primary-foreground fill-current translate-x-0.5" />
            </div>
          </div>
          {isCurrentSong && isPlaying && (
            <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
              <span className="text-[8px] text-primary-foreground font-bold">
                ▶
              </span>
            </div>
          )}
        </div>
        <div className="p-3">
          <p
            className={cn(
              "text-sm font-medium truncate",
              isCurrentSong && "text-primary",
            )}
          >
            {song.title}
          </p>
          <p className="text-xs text-muted-foreground truncate mt-0.5">
            {song.channelTitle}
          </p>
        </div>
      </button>
    );
  }

  return (
    <div
      data-ocid={`song.item.${index ?? 0}`}
      className={cn(
        "group flex items-center gap-3 p-3 rounded-xl transition-smooth hover:bg-secondary/60",
        isCurrentSong && "bg-primary/10",
        className,
      )}
    >
      <button
        type="button"
        className="relative flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden"
        aria-label={`Play ${song.title}`}
        onClick={handlePlay}
      >
        <img
          src={song.thumbnailUrl}
          alt={song.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-background/70 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
          <Play className="w-4 h-4 text-primary fill-current translate-x-0.5" />
        </div>
      </button>

      <button
        type="button"
        className="flex-1 min-w-0 text-left"
        aria-label={`Play ${song.title}`}
        onClick={handlePlay}
      >
        <p
          className={cn(
            "text-sm font-medium truncate",
            isCurrentSong && "text-primary",
          )}
        >
          {song.title}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <p className="text-xs text-muted-foreground truncate">
            {song.channelTitle}
          </p>
          {song.duration && (
            <span className="text-xs text-muted-foreground/60 flex-shrink-0">
              · {song.duration}
            </span>
          )}
        </div>
      </button>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
        {/* Download button / status */}
        {downloading ? (
          <div
            className="relative w-7 h-7 flex items-center justify-center"
            title="Downloading…"
          >
            <Loader2 className="w-4 h-4 text-primary animate-spin" />
            {progress[song.videoId] !== undefined && (
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-[9px] text-primary font-semibold">
                {progress[song.videoId]}%
              </span>
            )}
          </div>
        ) : downloaded ? (
          <span aria-label="Downloaded" className="flex items-center">
            <CheckCircle2 className="w-4 h-4 text-primary" />
          </span>
        ) : (
          <button
            type="button"
            data-ocid="song.download_button"
            aria-label={`Download ${song.title}`}
            onClick={(e) => {
              e.stopPropagation();
              downloadSong(song);
            }}
            className="p-1.5 rounded-full hover:bg-muted transition-smooth"
          >
            <ArrowDownToLine className="w-4 h-4 text-muted-foreground hover:text-primary transition-smooth" />
          </button>
        )}

        <button
          type="button"
          aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
          onClick={handleToggleFavorite}
          className="p-1.5 rounded-full hover:bg-muted transition-smooth"
          data-ocid="song.favorite_button"
        >
          <Heart
            className={cn(
              "w-4 h-4",
              favorited ? "text-primary fill-primary" : "text-muted-foreground",
            )}
          />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="More options"
              className="p-1.5 rounded-full hover:bg-muted transition-smooth"
              data-ocid="song.more_button"
            >
              <MoreVertical className="w-4 h-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuItem onClick={() => handleToggleFavorite()}>
              <Heart className="w-4 h-4 mr-2" />
              {favorited ? "Remove from Liked" : "Add to Liked"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handlePlay}>
              <ListPlus className="w-4 h-4 mr-2" />
              Play Next
            </DropdownMenuItem>
            {playlists.length > 0 && (
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <ListPlus className="w-4 h-4 mr-2" />
                  Add to Playlist
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-44">
                  {playlists.map((pl) => (
                    <DropdownMenuItem
                      key={pl.id}
                      onClick={() => addToPlaylist(pl.id, song)}
                    >
                      {pl.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            )}
            {onRemoveFromPlaylist && (
              <DropdownMenuItem
                onClick={() => onRemoveFromPlaylist(song.videoId)}
                className="text-destructive focus:text-destructive"
              >
                <ListMinus className="w-4 h-4 mr-2" />
                Remove from Playlist
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
