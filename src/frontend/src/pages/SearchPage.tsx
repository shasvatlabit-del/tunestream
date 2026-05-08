import { EmptyState } from "@/components/EmptyState";
import { SongCard } from "@/components/SongCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useYouTubeSearch } from "@/lib/backendApi";
import { AlertCircle, Music, RefreshCw, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const GENRE_CHIPS = [
  { label: "Pop", emoji: "🎵" },
  { label: "Hip-Hop", emoji: "🎤" },
  { label: "EDM", emoji: "🎧" },
  { label: "Rock", emoji: "🎸" },
  { label: "Jazz", emoji: "🎷" },
  { label: "Classical", emoji: "🎻" },
  { label: "Lo-fi", emoji: "☕" },
];

function SkeletonCard() {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl">
      <Skeleton className="flex-shrink-0 w-12 h-12 rounded-lg" />
      <div className="flex-1 min-w-0 space-y-2">
        <Skeleton className="h-3.5 w-3/4 rounded-full" />
        <Skeleton className="h-3 w-1/2 rounded-full" />
      </div>
      <Skeleton className="w-8 h-8 rounded-full flex-shrink-0" />
    </div>
  );
}

export default function SearchPage() {
  const [inputValue, setInputValue] = useState("");
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const {
    data: results,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useYouTubeSearch(query);

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Debounced search
  const handleInputChange = (value: string) => {
    setInputValue(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setQuery(value.trim());
    }, 300);
  };

  const handleClear = () => {
    setInputValue("");
    setQuery("");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    inputRef.current?.focus();
  };

  const handleChipClick = (label: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setInputValue(label);
    setQuery(label);
  };

  const loading = isLoading || isFetching;

  return (
    <div className="px-4 pt-4 pb-4 min-h-full">
      {/* Search bar */}
      <div className="sticky top-0 z-10 bg-background pt-10 pb-3">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-4 h-4 text-muted-foreground pointer-events-none" />
          <input
            ref={inputRef}
            type="search"
            value={inputValue}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Search songs, artists..."
            className="w-full bg-card border border-border rounded-2xl pl-11 pr-11 py-3.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-smooth"
            data-ocid="search.search_input"
            aria-label="Search songs and artists"
          />
          <AnimatePresence>
            {inputValue && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                onClick={handleClear}
                className="absolute right-3 p-1.5 text-muted-foreground hover:text-foreground transition-smooth rounded-full hover:bg-muted"
                aria-label="Clear search"
                data-ocid="search.clear_button"
              >
                <X className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Genre chips — shown when no query */}
      <AnimatePresence>
        {!query && (
          <motion.div
            key="chips"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mb-6"
          >
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
              Browse by mood
            </p>
            <div className="flex flex-wrap gap-2">
              {GENRE_CHIPS.map((chip, i) => (
                <motion.button
                  key={chip.label}
                  type="button"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => handleChipClick(chip.label)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-card border border-border rounded-full text-sm font-medium text-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-smooth"
                  data-ocid={`search.genre_chip.${i + 1}`}
                >
                  <span className="text-base leading-none">{chip.emoji}</span>
                  {chip.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skeleton loading state */}
      {loading && query && (
        <motion.div
          key="skeletons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-1"
          data-ocid="search.loading_state"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton index is stable
            <SkeletonCard key={i} />
          ))}
        </motion.div>
      )}

      {/* Error state */}
      {!loading && isError && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center text-center py-16 gap-4"
          data-ocid="search.error_state"
        >
          <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertCircle className="w-7 h-7 text-destructive" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Search failed</p>
            <p className="text-sm text-muted-foreground mt-1">
              Something went wrong. Try again.
            </p>
          </div>
          <button
            type="button"
            onClick={() => refetch()}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:opacity-90 transition-smooth"
            data-ocid="search.retry_button"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        </motion.div>
      )}

      {/* Empty results */}
      {!loading && !isError && query && results?.length === 0 && (
        <EmptyState
          icon={<Music className="w-12 h-12" />}
          title="No results found"
          description={`No songs found for \"${query}\". Try a different search.`}
          data-ocid="search.empty_state"
        />
      )}

      {/* Results list */}
      {!loading && !isError && results && results.length > 0 && (
        <motion.div
          key="results"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-1"
          data-ocid="search.results_list"
        >
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
            {results.length} result{results.length !== 1 ? "s" : ""}
          </p>
          {results.map((song, i) => (
            <motion.div
              key={song.videoId}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(i * 0.04, 0.4) }}
            >
              <SongCard song={song} index={i + 1} queue={results} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
