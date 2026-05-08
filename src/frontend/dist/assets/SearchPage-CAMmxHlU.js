import { c as createLucideIcon, r as reactExports, e as useYouTubeSearch, j as jsxRuntimeExports, S as Search, A as AnimatePresence, m as motion, X } from "./index-B1dkUF4_.js";
import { E as EmptyState } from "./downloadsStore-B8QsKUYJ.js";
import { S as SongCard } from "./SongCard-kfCjKGal.js";
import { S as Skeleton } from "./skeleton-BebGofY9.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }]
];
const Music = createLucideIcon("music", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
const GENRE_CHIPS = [
  { label: "Pop", emoji: "🎵" },
  { label: "Hip-Hop", emoji: "🎤" },
  { label: "EDM", emoji: "🎧" },
  { label: "Rock", emoji: "🎸" },
  { label: "Jazz", emoji: "🎷" },
  { label: "Classical", emoji: "🎻" },
  { label: "Lo-fi", emoji: "☕" }
];
function SkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 rounded-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "flex-shrink-0 w-12 h-12 rounded-lg" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-3/4 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2 rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-8 h-8 rounded-full flex-shrink-0" })
  ] });
}
function SearchPage() {
  const [inputValue, setInputValue] = reactExports.useState("");
  const [query, setQuery] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  const debounceRef = reactExports.useRef(null);
  const {
    data: results,
    isLoading,
    isFetching,
    isError,
    refetch
  } = useYouTubeSearch(query);
  reactExports.useEffect(() => {
    var _a;
    (_a = inputRef.current) == null ? void 0 : _a.focus();
  }, []);
  const handleInputChange = (value) => {
    setInputValue(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setQuery(value.trim());
    }, 300);
  };
  const handleClear = () => {
    var _a;
    setInputValue("");
    setQuery("");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    (_a = inputRef.current) == null ? void 0 : _a.focus();
  };
  const handleChipClick = (label) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setInputValue(label);
    setQuery(label);
  };
  const loading = isLoading || isFetching;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-4 min-h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-10 bg-background pt-10 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-4 w-4 h-4 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          ref: inputRef,
          type: "search",
          value: inputValue,
          onChange: (e) => handleInputChange(e.target.value),
          placeholder: "Search songs, artists...",
          className: "w-full bg-card border border-border rounded-2xl pl-11 pr-11 py-3.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-smooth",
          "data-ocid": "search.search_input",
          "aria-label": "Search songs and artists"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: inputValue && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.button,
        {
          type: "button",
          initial: { opacity: 0, scale: 0.8 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0, scale: 0.8 },
          transition: { duration: 0.15 },
          onClick: handleClear,
          className: "absolute right-3 p-1.5 text-muted-foreground hover:text-foreground transition-smooth rounded-full hover:bg-muted",
          "aria-label": "Clear search",
          "data-ocid": "search.clear_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: !query && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.2 },
        className: "mb-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3", children: "Browse by mood" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: GENRE_CHIPS.map((chip, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              type: "button",
              initial: { opacity: 0, scale: 0.9 },
              animate: { opacity: 1, scale: 1 },
              transition: { delay: i * 0.04 },
              onClick: () => handleChipClick(chip.label),
              className: "flex items-center gap-1.5 px-4 py-2 bg-card border border-border rounded-full text-sm font-medium text-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-smooth",
              "data-ocid": `search.genre_chip.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base leading-none", children: chip.emoji }),
                chip.label
              ]
            },
            chip.label
          )) })
        ]
      },
      "chips"
    ) }),
    loading && query && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        className: "space-y-1",
        "data-ocid": "search.loading_state",
        children: Array.from({ length: 6 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton index is stable
          /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, i)
        ))
      },
      "skeletons"
    ),
    !loading && isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        className: "flex flex-col items-center justify-center text-center py-16 gap-4",
        "data-ocid": "search.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-7 h-7 text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "Search failed" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Something went wrong. Try again." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => refetch(),
              className: "flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:opacity-90 transition-smooth",
              "data-ocid": "search.retry_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4" }),
                "Try Again"
              ]
            }
          )
        ]
      }
    ),
    !loading && !isError && query && (results == null ? void 0 : results.length) === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "w-12 h-12" }),
        title: "No results found",
        description: `No songs found for "${query}". Try a different search.`,
        "data-ocid": "search.empty_state"
      }
    ),
    !loading && !isError && results && results.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        className: "space-y-1",
        "data-ocid": "search.results_list",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3", children: [
            results.length,
            " result",
            results.length !== 1 ? "s" : ""
          ] }),
          results.map((song, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, x: -8 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: Math.min(i * 0.04, 0.4) },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SongCard, { song, index: i + 1, queue: results })
            },
            song.videoId
          ))
        ]
      },
      "results"
    )
  ] });
}
export {
  SearchPage as default
};
