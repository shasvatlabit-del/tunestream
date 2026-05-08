import { usePlayerControls } from "@/hooks/usePlayerControls";
import { cn } from "@/lib/utils";
import { usePlayerStore } from "@/store/playerStore";
import { ChevronDown, ChevronUp, GripVertical, Trash2 } from "lucide-react";
import { motion } from "motion/react";

export function QueuePanel() {
  const { queue, queueIndex, moveQueueItem, removeFromQueue } =
    usePlayerStore();
  const { playSong } = usePlayerControls();

  if (queue.length === 0) {
    return (
      <div
        data-ocid="queue.empty_state"
        className="flex-1 flex flex-col items-center justify-center gap-2 text-muted-foreground text-sm pb-8"
      >
        <GripVertical className="w-8 h-8 opacity-30" />
        <p>Your queue is empty</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 pb-8" data-ocid="queue.panel">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Up Next
        </h3>
        <span className="text-xs text-muted-foreground">
          {queue.length} songs
        </span>
      </div>

      <div className="space-y-1">
        {queue.map((song, i) => (
          <motion.div
            key={`${song.videoId}-${i}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20, height: 0 }}
            transition={{ delay: i * 0.03, duration: 0.2 }}
            data-ocid={`queue.item.${i + 1}`}
            className={cn(
              "flex items-center gap-2 p-2.5 rounded-xl group transition-smooth hover:bg-muted/60",
              i === queueIndex && "bg-primary/10",
            )}
          >
            {/* Drag handle (visual) + reorder buttons */}
            <div className="flex flex-col items-center gap-0.5 flex-shrink-0">
              <button
                type="button"
                aria-label="Move up"
                disabled={i === 0}
                onClick={() => moveQueueItem(i, i - 1)}
                className="w-5 h-5 flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-20 transition-smooth"
                data-ocid={`queue.move_up_button.${i + 1}`}
              >
                <ChevronUp className="w-3 h-3" />
              </button>
              <GripVertical className="w-4 h-4 text-muted-foreground/40" />
              <button
                type="button"
                aria-label="Move down"
                disabled={i === queue.length - 1}
                onClick={() => moveQueueItem(i, i + 1)}
                className="w-5 h-5 flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-20 transition-smooth"
                data-ocid={`queue.move_down_button.${i + 1}`}
              >
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>

            {/* Thumbnail */}
            <button
              type="button"
              onClick={() => playSong(song)}
              className="flex items-center gap-3 flex-1 min-w-0 text-left"
              aria-label={`Play ${song.title}`}
            >
              <img
                src={song.thumbnailUrl}
                alt={song.title}
                className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p
                  className={cn(
                    "text-sm font-medium truncate",
                    i === queueIndex && "text-primary",
                  )}
                >
                  {song.title}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {song.channelTitle}
                </p>
              </div>
              {i === queueIndex && (
                <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0 animate-pulse" />
              )}
            </button>

            {/* Remove */}
            <button
              type="button"
              aria-label="Remove from queue"
              onClick={() => removeFromQueue(i)}
              className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth opacity-0 group-hover:opacity-100"
              data-ocid={`queue.remove_button.${i + 1}`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
