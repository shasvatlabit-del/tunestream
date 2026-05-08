import { c as createLucideIcon, u as useLibraryStore, a as useTrending, b as usePlayerStore, j as jsxRuntimeExports, m as motion, S as Search, H as Heart, D as Download, L as Link, d as usePlayerControls, P as Play } from "./index-B1dkUF4_.js";
import { E as EmptyState } from "./downloadsStore-B8QsKUYJ.js";
import { S as SongCard } from "./SongCard-kfCjKGal.js";
import { S as Skeleton } from "./skeleton-BebGofY9.js";
import { M as Music2 } from "./music-2-l4OJIQ9O.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
function getGreeting() {
  const hour = (/* @__PURE__ */ new Date()).getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
function HeroCard({ song }) {
  const { playSong } = usePlayerControls();
  const { currentSong, isPlaying } = usePlayerStore();
  const isActive = (currentSong == null ? void 0 : currentSong.videoId) === song.videoId;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
      "data-ocid": "home.hero_card",
      className: "relative rounded-2xl overflow-hidden h-52 w-full cursor-pointer group",
      onClick: () => playSong(song),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: song.thumbnailUrl,
            alt: song.title,
            className: "absolute inset-0 w-full h-full object-cover transition-smooth group-hover:scale-105"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/95 via-background/50 to-transparent" }),
        isActive && isPlaying && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 right-3 flex items-center gap-1.5 bg-primary/90 backdrop-blur-sm rounded-full px-2.5 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary-foreground font-semibold", children: "Now Playing" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-0.5 h-3", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-0.5 bg-primary-foreground rounded-full animate-bounce",
              style: {
                height: `${6 + i * 2}px`,
                animationDelay: `${i * 0.15}s`
              }
            },
            i
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary font-semibold uppercase tracking-widest mb-1", children: isActive && isPlaying ? "Now Playing" : "Featured Track" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-foreground font-display font-bold text-lg leading-tight line-clamp-2 mb-1", children: song.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm truncate", children: song.channelTitle })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center shadow-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-7 h-7 text-primary-foreground fill-current translate-x-0.5" }) }) })
      ]
    }
  );
}
function TrendingSkeletons() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 pb-2", children: Array.from({ length: 5 }).map((_, i) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 w-44", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full h-24 rounded-xl mb-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-3/4 rounded mb-1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2 rounded" })
    ] }, i)
  )) });
}
function TrendingCompactCard({
  song,
  index,
  queue
}) {
  const { playSong } = usePlayerControls();
  const { currentSong, isPlaying, setQueue } = usePlayerStore();
  const isActive = (currentSong == null ? void 0 : currentSong.videoId) === song.videoId;
  const handlePlay = () => {
    const idx = queue.findIndex((s) => s.videoId === song.videoId);
    setQueue(queue, idx >= 0 ? idx : 0);
    playSong(song);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.button,
    {
      type: "button",
      "data-ocid": `home.trending.item.${index + 1}`,
      initial: { opacity: 0, x: 20 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.35, delay: index * 0.07 },
      className: "flex-shrink-0 w-44 group text-left rounded-xl overflow-hidden bg-card border border-border hover:border-primary/40 transition-smooth hover:shadow-lg hover:shadow-primary/5",
      onClick: handlePlay,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-24 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: song.thumbnailUrl,
              alt: song.title,
              className: "w-full h-full object-cover transition-smooth group-hover:scale-105",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4 text-primary-foreground fill-current translate-x-0.5" }) }) }),
          isActive && isPlaying && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-1.5 right-1.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[7px] text-primary-foreground", children: "▶" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `text-xs font-semibold truncate leading-tight ${isActive ? "text-primary" : "text-foreground"}`,
              children: song.title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: song.channelTitle })
        ] })
      ]
    }
  );
}
const quickLinks = [
  { icon: Search, label: "Search", to: "/search", ocid: "home.search_chip" },
  {
    icon: Heart,
    label: "Favorites",
    to: "/library",
    ocid: "home.favorites_chip"
  },
  {
    icon: Download,
    label: "Downloads",
    to: "/downloads",
    ocid: "home.downloads_chip"
  }
];
function HomePage() {
  const { recentlyPlayed } = useLibraryStore();
  const { data: trending, isLoading: trendingLoading } = useTrending();
  const { currentSong } = usePlayerStore();
  const heroSong = currentSong ?? (trending == null ? void 0 : trending[0]) ?? null;
  const recentSlice = recentlyPlayed.slice(0, 10);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-full pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-6 pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: -12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body", children: getGreeting() }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-foreground font-display text-2xl font-bold mt-0.5", children: "TuneStream" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mt-4", "data-ocid": "home.quick_links", children: quickLinks.map(({ icon: Icon, label, to, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": ocid,
          className: "flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary border border-border text-sm font-medium text-foreground hover:border-primary/50 hover:bg-primary/10 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-primary" }),
            label
          ]
        }
      ) }, label)) })
    ] }),
    heroSong && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeroCard, { song: heroSong }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-6", "data-ocid": "home.trending_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-foreground font-display font-semibold text-base", children: "Trending" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pl-4 overflow-x-auto scrollbar-none", children: trendingLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingSkeletons, {}) : !trending || trending.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-10 h-10" }),
          title: "No trending songs",
          description: "Check back later for trending tracks.",
          className: "py-8"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 pb-2 pr-4", children: trending.map((song, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        TrendingCompactCard,
        {
          song,
          index: i,
          queue: trending
        },
        song.videoId
      )) }) })
    ] }),
    recentSlice.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-4", "data-ocid": "home.recently_played_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-foreground font-display font-semibold text-base", children: "Recently Played" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "px-4 flex flex-col gap-1",
          "data-ocid": "home.recent_list",
          children: recentSlice.map((song, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, x: -16 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.3, delay: i * 0.05 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                SongCard,
                {
                  song,
                  index: i + 1,
                  queue: recentSlice,
                  variant: "row"
                }
              )
            },
            song.videoId
          ))
        }
      )
    ] }),
    recentSlice.length === 0 && !trendingLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "home.empty_state",
        className: "rounded-2xl bg-card border border-border p-8 flex flex-col items-center gap-3 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "w-12 h-12 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "Nothing played yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Search for songs to get started" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/search", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "home.goto_search_button",
              className: "mt-2 px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-smooth",
              children: "Explore Music"
            }
          ) })
        ]
      }
    ) })
  ] });
}
export {
  HomePage as default
};
