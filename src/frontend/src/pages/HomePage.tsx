import { EmptyState } from "@/components/EmptyState";
import { SongCard } from "@/components/SongCard";
import { Skeleton } from "@/components/ui/skeleton";
import { usePlayerControls } from "@/hooks/usePlayerControls";
import { useTrending } from "@/lib/backendApi";
import { useLibraryStore } from "@/store/libraryStore";
import { usePlayerStore } from "@/store/playerStore";
import type { PlayerSong } from "@/store/playerStore";
import { Link } from "@tanstack/react-router";
import {
  Download,
  Heart,
  Music2,
  Play,
  Search,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function HeroCard({ song }: { song: PlayerSong }) {
  const { playSong } = usePlayerControls();
  const { currentSong, isPlaying } = usePlayerStore();
  const isActive = currentSong?.videoId === song.videoId;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      data-ocid="home.hero_card"
      className="relative rounded-2xl overflow-hidden h-52 w-full cursor-pointer group"
      onClick={() => playSong(song)}
    >
      <img
        src={song.thumbnailUrl}
        alt={song.title}
        className="absolute inset-0 w-full h-full object-cover transition-smooth group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/50 to-transparent" />
      {isActive && isPlaying && (
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-primary/90 backdrop-blur-sm rounded-full px-2.5 py-1">
          <span className="text-xs text-primary-foreground font-semibold">
            Now Playing
          </span>
          <div className="flex items-end gap-0.5 h-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-0.5 bg-primary-foreground rounded-full animate-bounce"
                style={{
                  height: `${6 + i * 2}px`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        </div>
      )}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="text-xs text-primary font-semibold uppercase tracking-widest mb-1">
          {isActive && isPlaying ? "Now Playing" : "Featured Track"}
        </p>
        <h2 className="text-foreground font-display font-bold text-lg leading-tight line-clamp-2 mb-1">
          {song.title}
        </h2>
        <p className="text-muted-foreground text-sm truncate">
          {song.channelTitle}
        </p>
      </div>
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth">
        <div className="w-14 h-14 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center shadow-xl">
          <Play className="w-7 h-7 text-primary-foreground fill-current translate-x-0.5" />
        </div>
      </div>
    </motion.div>
  );
}

function TrendingSkeletons() {
  return (
    <div className="flex gap-3 pb-2">
      {Array.from({ length: 5 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
        <div key={i} className="flex-shrink-0 w-44">
          <Skeleton className="w-full h-24 rounded-xl mb-2" />
          <Skeleton className="h-3 w-3/4 rounded mb-1" />
          <Skeleton className="h-3 w-1/2 rounded" />
        </div>
      ))}
    </div>
  );
}

function TrendingCompactCard({
  song,
  index,
  queue,
}: {
  song: PlayerSong;
  index: number;
  queue: PlayerSong[];
}) {
  const { playSong } = usePlayerControls();
  const { currentSong, isPlaying, setQueue } = usePlayerStore();
  const isActive = currentSong?.videoId === song.videoId;

  const handlePlay = () => {
    const idx = queue.findIndex((s) => s.videoId === song.videoId);
    setQueue(queue, idx >= 0 ? idx : 0);
    playSong(song);
  };

  return (
    <motion.button
      type="button"
      data-ocid={`home.trending.item.${index + 1}`}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
      className="flex-shrink-0 w-44 group text-left rounded-xl overflow-hidden bg-card border border-border hover:border-primary/40 transition-smooth hover:shadow-lg hover:shadow-primary/5"
      onClick={handlePlay}
    >
      <div className="relative w-full h-24 overflow-hidden">
        <img
          src={song.thumbnailUrl}
          alt={song.title}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
            <Play className="w-4 h-4 text-primary-foreground fill-current translate-x-0.5" />
          </div>
        </div>
        {isActive && isPlaying && (
          <div className="absolute bottom-1.5 right-1.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
            <span className="text-[7px] text-primary-foreground">▶</span>
          </div>
        )}
      </div>
      <div className="p-2.5">
        <p
          className={`text-xs font-semibold truncate leading-tight ${isActive ? "text-primary" : "text-foreground"}`}
        >
          {song.title}
        </p>
        <p className="text-xs text-muted-foreground truncate mt-0.5">
          {song.channelTitle}
        </p>
      </div>
    </motion.button>
  );
}

const quickLinks = [
  { icon: Search, label: "Search", to: "/search", ocid: "home.search_chip" },
  {
    icon: Heart,
    label: "Favorites",
    to: "/library",
    ocid: "home.favorites_chip",
  },
  {
    icon: Download,
    label: "Downloads",
    to: "/downloads",
    ocid: "home.downloads_chip",
  },
];

export default function HomePage() {
  const { recentlyPlayed } = useLibraryStore();
  const { data: trending, isLoading: trendingLoading } = useTrending();
  const { currentSong } = usePlayerStore();

  const heroSong: PlayerSong | null =
    currentSong ?? (trending?.[0] as PlayerSong | undefined) ?? null;
  const recentSlice = recentlyPlayed.slice(0, 10);

  return (
    <div className="min-h-full pb-6">
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-muted-foreground text-sm font-body">
            {getGreeting()}
          </p>
          <h1 className="text-foreground font-display text-2xl font-bold mt-0.5">
            TuneStream
          </h1>
        </motion.div>

        {/* Quick access chips */}
        <div className="flex gap-2 mt-4" data-ocid="home.quick_links">
          {quickLinks.map(({ icon: Icon, label, to, ocid }) => (
            <Link key={label} to={to}>
              <button
                type="button"
                data-ocid={ocid}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary border border-border text-sm font-medium text-foreground hover:border-primary/50 hover:bg-primary/10 transition-smooth"
              >
                <Icon className="w-3.5 h-3.5 text-primary" />
                {label}
              </button>
            </Link>
          ))}
        </div>
      </div>

      {/* Hero Card */}
      {heroSong && (
        <div className="px-4 mb-6">
          <HeroCard song={heroSong} />
        </div>
      )}

      {/* Trending Section */}
      <section className="mb-6" data-ocid="home.trending_section">
        <div className="flex items-center gap-2 px-4 mb-3">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h2 className="text-foreground font-display font-semibold text-base">
            Trending
          </h2>
        </div>
        <div className="pl-4 overflow-x-auto scrollbar-none">
          {trendingLoading ? (
            <TrendingSkeletons />
          ) : !trending || trending.length === 0 ? (
            <EmptyState
              icon={<TrendingUp className="w-10 h-10" />}
              title="No trending songs"
              description="Check back later for trending tracks."
              className="py-8"
            />
          ) : (
            <div className="flex gap-3 pb-2 pr-4">
              {(trending as PlayerSong[]).map((song, i) => (
                <TrendingCompactCard
                  key={song.videoId}
                  song={song}
                  index={i}
                  queue={trending as PlayerSong[]}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recently Played Section */}
      {recentSlice.length > 0 && (
        <section className="mb-4" data-ocid="home.recently_played_section">
          <div className="flex items-center gap-2 px-4 mb-3">
            <Music2 className="w-4 h-4 text-primary" />
            <h2 className="text-foreground font-display font-semibold text-base">
              Recently Played
            </h2>
          </div>
          <div
            className="px-4 flex flex-col gap-1"
            data-ocid="home.recent_list"
          >
            {recentSlice.map((song, i) => (
              <motion.div
                key={song.videoId}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <SongCard
                  song={song}
                  index={i + 1}
                  queue={recentSlice}
                  variant="row"
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {recentSlice.length === 0 && !trendingLoading && (
        <div className="px-4 mt-4">
          <div
            data-ocid="home.empty_state"
            className="rounded-2xl bg-card border border-border p-8 flex flex-col items-center gap-3 text-center"
          >
            <Music2 className="w-12 h-12 text-muted-foreground/40" />
            <p className="text-foreground font-semibold">Nothing played yet</p>
            <p className="text-muted-foreground text-sm">
              Search for songs to get started
            </p>
            <Link to="/search">
              <button
                type="button"
                data-ocid="home.goto_search_button"
                className="mt-2 px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-smooth"
              >
                Explore Music
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
