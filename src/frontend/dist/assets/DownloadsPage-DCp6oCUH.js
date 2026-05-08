import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, m as motion, D as Download, A as AnimatePresence, b as usePlayerStore, d as usePlayerControls, P as Play, T as Trash2 } from "./index-B1dkUF4_.js";
import { u as useDownloadsStore, E as EmptyState, d as deleteSongBlob, L as LoaderCircle, g as getSongBlob } from "./downloadsStore-B8QsKUYJ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "22", x2: "2", y1: "12", y2: "12", key: "1y58io" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ],
  ["line", { x1: "6", x2: "6.01", y1: "16", y2: "16", key: "sgf278" }],
  ["line", { x1: "10", x2: "10.01", y1: "16", y2: "16", key: "1l4acy" }]
];
const HardDrive = createLucideIcon("hard-drive", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
  ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
  ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const WifiOff = createLucideIcon("wifi-off", __iconNode);
function formatBytes(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
function DownloadedRow({
  item,
  index,
  onDelete
}) {
  const { song } = item;
  const { currentSong, isPlaying } = usePlayerStore();
  const { playSong } = usePlayerControls();
  const [playing, setPlaying] = reactExports.useState(false);
  const isActive = (currentSong == null ? void 0 : currentSong.videoId) === song.videoId;
  const handlePlay = async () => {
    setPlaying(true);
    try {
      const blob = await getSongBlob(song.videoId);
      if (blob) {
        const blobUrl = URL.createObjectURL(blob);
        const offlineSong = { ...song, streamUrl: blobUrl };
        await playSong(offlineSong);
      } else {
        await playSong(song);
      }
    } finally {
      setPlaying(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      layout: true,
      initial: { opacity: 0, x: -20 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 20, height: 0 },
      transition: { duration: 0.25 },
      "data-ocid": `downloads.item.${index + 1}`,
      className: `flex items-center gap-3 p-3 rounded-xl transition-smooth hover:bg-secondary/50 ${isActive ? "bg-primary/10" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: song.thumbnailUrl,
              alt: song.title,
              className: "w-full h-full object-cover",
              loading: "lazy"
            }
          ),
          isActive && isPlaying && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/80 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-0.5 h-4", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-0.5 bg-white rounded-full animate-bounce",
              style: {
                height: `${5 + i * 3}px`,
                animationDelay: `${i * 0.15}s`
              }
            },
            i
          )) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `text-sm font-semibold truncate leading-tight ${isActive ? "text-primary" : "text-foreground"}`,
              children: song.title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: song.channelTitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                "data-ocid": `downloads.offline_badge.${index + 1}`,
                className: "inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-2 py-0.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(WifiOff, { className: "w-2.5 h-2.5" }),
                  "Offline"
                ]
              }
            ),
            item.size && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/70", children: formatBytes(item.size) }),
            song.duration && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/70", children: song.duration })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `downloads.play_button.${index + 1}`,
              "aria-label": `Play ${song.title} offline`,
              onClick: handlePlay,
              disabled: playing,
              className: "w-9 h-9 rounded-full bg-primary/15 hover:bg-primary/25 flex items-center justify-center transition-smooth disabled:opacity-50",
              children: playing ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 text-primary animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4 text-primary fill-current translate-x-0.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `downloads.delete_button.${index + 1}`,
              "aria-label": `Delete ${song.title}`,
              onClick: () => onDelete(song.videoId),
              className: "w-9 h-9 rounded-full hover:bg-destructive/15 flex items-center justify-center transition-smooth group",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4 text-muted-foreground group-hover:text-destructive transition-smooth" })
            }
          )
        ] })
      ]
    }
  );
}
function ConfirmDialog({
  songTitle,
  onConfirm,
  onCancel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      "data-ocid": "downloads.confirm_dialog",
      className: "fixed inset-0 z-50 flex items-end justify-center bg-background/80 backdrop-blur-sm px-4 pb-8",
      onClick: onCancel,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { y: 60, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          exit: { y: 60, opacity: 0 },
          transition: { type: "spring", stiffness: 300, damping: 30 },
          className: "w-full max-w-sm bg-card border border-border rounded-2xl p-5 shadow-xl",
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-destructive/15 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-5 h-5 text-destructive" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-foreground font-display font-semibold", children: "Delete Download" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "This will remove the offline file." })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/80 text-sm mb-5 line-clamp-2", children: songTitle }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "downloads.cancel_button",
                  onClick: onCancel,
                  className: "flex-1 py-2.5 rounded-xl border border-border text-foreground text-sm font-semibold hover:bg-secondary/50 transition-smooth",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "downloads.confirm_button",
                  onClick: onConfirm,
                  className: "flex-1 py-2.5 rounded-xl bg-destructive text-destructive-foreground text-sm font-semibold hover:opacity-90 transition-smooth",
                  children: "Delete"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function DownloadsPage() {
  const { getDownloadedList, removeDownload } = useDownloadsStore();
  const [pendingDelete, setPendingDelete] = reactExports.useState(
    null
  );
  const downloads = getDownloadedList();
  const totalSize = downloads.reduce((sum, d) => sum + (d.size ?? 0), 0);
  const handleDelete = (videoId) => {
    const item = downloads.find((d) => d.song.videoId === videoId);
    if (item) setPendingDelete(item);
  };
  const confirmDelete = async () => {
    if (!pendingDelete) return;
    await deleteSongBlob(pendingDelete.song.videoId);
    removeDownload(pendingDelete.song.videoId);
    setPendingDelete(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-full pb-6", "data-ocid": "downloads.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-6 pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: -12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4 },
          className: "flex items-center gap-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-foreground font-display text-xl font-bold", children: "Downloads" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Offline listening collection" })
            ] })
          ]
        }
      ),
      downloads.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay: 0.1 },
          "data-ocid": "downloads.storage_indicator",
          className: "mt-4 flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(HardDrive, { className: "w-5 h-5 text-primary flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground text-sm font-semibold", children: [
                downloads.length,
                " song",
                downloads.length !== 1 ? "s" : "",
                " ",
                "downloaded"
              ] }),
              totalSize > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs mt-0.5", children: [
                "~",
                formatBytes(totalSize),
                " stored locally"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-2 py-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(WifiOff, { className: "w-2.5 h-2.5" }),
              "Offline Ready"
            ] })
          ]
        }
      )
    ] }),
    downloads.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: 0.15 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            "data-ocid": "downloads.empty_state",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-12 h-12" }),
            title: "No downloaded songs",
            description: "Download songs to listen offline! Tap the download icon on any song."
          }
        )
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4", "data-ocid": "downloads.list", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: downloads.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      DownloadedRow,
      {
        item,
        index: i,
        onDelete: handleDelete
      },
      item.song.videoId
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: pendingDelete && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmDialog,
      {
        songTitle: pendingDelete.song.title,
        onConfirm: confirmDelete,
        onCancel: () => setPendingDelete(null)
      }
    ) })
  ] });
}
export {
  DownloadsPage as default
};
