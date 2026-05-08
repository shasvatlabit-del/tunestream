import { c as createLucideIcon, h as useParams, i as useNavigate, u as useLibraryStore, b as usePlayerStore, d as usePlayerControls, r as reactExports, j as jsxRuntimeExports, g as ListMusic, B as Button, P as Play, k as Shuffle, T as Trash2, m as motion } from "./index-B1dkUF4_.js";
import { E as EmptyState } from "./downloadsStore-B8QsKUYJ.js";
import { S as SongCard } from "./SongCard-kfCjKGal.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, I as Input } from "./input-BjTblLI0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode);
function formatDuration(raw) {
  const parts = raw.split(":").map(Number);
  if (parts.length === 3)
    return (parts[0] ?? 0) * 3600 + (parts[1] ?? 0) * 60 + (parts[2] ?? 0);
  if (parts.length === 2) return (parts[0] ?? 0) * 60 + (parts[1] ?? 0);
  return 0;
}
function formatTotalDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor(seconds % 3600 / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m} min`;
}
function PlaylistPage() {
  const params = useParams({ strict: false });
  const id = params.id ?? "";
  const navigate = useNavigate();
  const { getPlaylist, renamePlaylist, deletePlaylist, removeFromPlaylist } = useLibraryStore();
  const { setQueue, toggleShuffle } = usePlayerStore();
  const { playSong } = usePlayerControls();
  const [showRename, setShowRename] = reactExports.useState(false);
  const [showDelete, setShowDelete] = reactExports.useState(false);
  const [renameName, setRenameName] = reactExports.useState("");
  const playlist = getPlaylist(id);
  if (!playlist) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/library" }),
          className: "flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth mb-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            "Back to Library"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ListMusic, { className: "w-12 h-12" }),
          title: "Playlist not found",
          description: "This playlist may have been deleted"
        }
      )
    ] });
  }
  const totalSeconds = playlist.songs.reduce(
    (acc, s) => acc + (s.duration ? formatDuration(s.duration) : 0),
    0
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "px-4 pt-14 pb-8",
        style: {
          background: "linear-gradient(180deg, oklch(0.18 0.04 142 / 0.5) 0%, oklch(0.09 0 0) 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: "/library" }),
              className: "flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth mb-6",
              "data-ocid": "playlist.back_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
                "Library"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-28 h-28 rounded-2xl bg-muted flex items-center justify-center overflow-hidden shadow-xl flex-shrink-0", children: playlist.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: playlist.coverUrl,
                alt: playlist.name,
                className: "w-full h-full object-cover"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(ListMusic, { className: "w-10 h-10 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-1", children: "Playlist" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold truncate", children: playlist.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-1.5 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  playlist.songs.length,
                  " ",
                  playlist.songs.length === 1 ? "song" : "songs"
                ] }),
                totalSeconds > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                  formatTotalDuration(totalSeconds)
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: handlePlayAll,
                disabled: playlist.songs.length === 0,
                className: "flex-1",
                "data-ocid": "playlist.play_all_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4 mr-2 fill-current" }),
                  "Play All"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                onClick: handleShuffle,
                disabled: playlist.songs.length === 0,
                className: "flex-1",
                "data-ocid": "playlist.shuffle_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shuffle, { className: "w-4 h-4 mr-2" }),
                  "Shuffle"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "icon",
                onClick: handleRenameOpen,
                "aria-label": "Rename playlist",
                "data-ocid": "playlist.edit_button",
                className: "flex-shrink-0",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "icon",
                onClick: () => setShowDelete(true),
                "aria-label": "Delete playlist",
                "data-ocid": "playlist.delete_button",
                className: "flex-shrink-0 text-muted-foreground hover:text-destructive",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4", children: playlist.songs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ListMusic, { className: "w-12 h-12" }),
        title: "Playlist is empty",
        description: "Add songs from search or trending to this playlist"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: playlist.songs.map((song, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: i * 0.03 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SongCard,
          {
            song,
            index: i + 1,
            queue: playlist.songs,
            onRemoveFromPlaylist: (videoId) => removeFromPlaylist(id, videoId)
          }
        )
      },
      song.videoId
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showRename, onOpenChange: setShowRename, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "sm:max-w-sm",
        "data-ocid": "playlist.rename.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Rename Playlist" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: renameName,
                onChange: (e) => setRenameName(e.target.value),
                onKeyDown: (e) => e.key === "Enter" && handleRenameConfirm(),
                autoFocus: true,
                "data-ocid": "playlist.rename_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  onClick: () => setShowRename(false),
                  "data-ocid": "playlist.rename.cancel_button",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  onClick: handleRenameConfirm,
                  disabled: !renameName.trim(),
                  "data-ocid": "playlist.rename.confirm_button",
                  children: "Save"
                }
              )
            ] })
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showDelete, onOpenChange: setShowDelete, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "sm:max-w-sm",
        "data-ocid": "playlist.delete.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Delete Playlist?" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground pt-1", children: [
            "Are you sure you want to delete ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: playlist.name }),
            "? This cannot be undone."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end pt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                onClick: () => setShowDelete(false),
                "data-ocid": "playlist.delete.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "destructive",
                onClick: handleDeleteConfirm,
                "data-ocid": "playlist.delete.confirm_button",
                children: "Delete"
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
export {
  PlaylistPage as default
};
