import { c as createLucideIcon, r as reactExports, u as useLibraryStore, d as usePlayerControls, j as jsxRuntimeExports, B as Button, P as Play, g as ListMusic, H as Heart, f as cn, A as AnimatePresence, m as motion, L as Link } from "./index-B1dkUF4_.js";
import { E as EmptyState } from "./downloadsStore-B8QsKUYJ.js";
import { S as SongCard } from "./SongCard-kfCjKGal.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, I as Input } from "./input-BjTblLI0.js";
import { M as Music2 } from "./music-2-l4OJIQ9O.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode);
function LibraryPage() {
  const [tab, setTab] = reactExports.useState("playlists");
  const [showCreate, setShowCreate] = reactExports.useState(false);
  const [newName, setNewName] = reactExports.useState("");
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-14 pb-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold", children: "Your Library" }),
      tab === "playlists" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => setShowCreate(true),
          "data-ocid": "library.create_playlist_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
            " New"
          ]
        }
      ),
      tab === "favorites" && favoriteSongs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          variant: "ghost",
          onClick: handlePlayFavorites,
          "data-ocid": "library.play_favorites_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4 mr-1 fill-current" }),
            " Play All"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1 p-1 bg-muted/50 rounded-xl mb-6",
        role: "tablist",
        children: ["playlists", "favorites"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": tab === t,
            onClick: () => setTab(t),
            "data-ocid": `library.${t}_tab`,
            className: cn(
              "flex-1 py-2 text-xs font-semibold rounded-lg capitalize transition-smooth flex items-center justify-center gap-1.5",
              tab === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            ),
            children: t === "playlists" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ListMusic, { className: "w-3.5 h-3.5" }),
              " Playlists"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-3.5 h-3.5" }),
              " Favorites"
            ] })
          },
          t
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
      tab === "playlists" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -8 },
          transition: { duration: 0.2 },
          "data-ocid": "library.playlists_list",
          children: playlists.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ListMusic, { className: "w-12 h-12" }),
              title: "No playlists yet — create one!",
              description: "Organize your favorite songs into playlists",
              action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  onClick: () => setShowCreate(true),
                  "data-ocid": "library.empty_create_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
                    " Create Playlist"
                  ]
                }
              )
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: playlists.map((pl, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.92 },
              animate: { opacity: 1, scale: 1 },
              transition: {
                delay: i * 0.06,
                type: "spring",
                stiffness: 300,
                damping: 24
              },
              "data-ocid": `library.playlist.item.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/playlist/$id",
                  params: { id: pl.id },
                  className: "block group",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl overflow-hidden bg-card border border-border hover:border-primary/40 transition-smooth hover:shadow-lg hover:shadow-primary/5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-square overflow-hidden bg-muted", children: [
                      pl.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: pl.coverUrl,
                          alt: pl.name,
                          className: "w-full h-full object-cover transition-smooth group-hover:scale-105"
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "w-10 h-10 text-muted-foreground/40" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-5 h-5 text-primary-foreground fill-current translate-x-0.5" }) }) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold truncate", children: pl.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                        pl.songs.length,
                        " ",
                        pl.songs.length === 1 ? "song" : "songs"
                      ] })
                    ] })
                  ] })
                }
              )
            },
            pl.id
          )) })
        },
        "playlists"
      ),
      tab === "favorites" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -8 },
          transition: { duration: 0.2 },
          "data-ocid": "library.favorites_list",
          children: favoriteSongs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-12 h-12" }),
              title: "No liked songs yet",
              description: "Heart a song to save it here!"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: favoriteSongs.map((song, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, x: -12 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: i * 0.04 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SongCard, { song, index: i + 1, queue: favoriteSongs })
            },
            song.videoId
          )) })
        },
        "favorites"
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showCreate, onOpenChange: setShowCreate, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        "data-ocid": "library.create_playlist.dialog",
        className: "sm:max-w-sm",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "New Playlist" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
              className: "space-y-4 pt-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "Give it a name...",
                    value: newName,
                    onChange: (e) => setNewName(e.target.value),
                    onKeyDown: (e) => e.key === "Enter" && handleCreate(),
                    autoFocus: true,
                    "data-ocid": "library.playlist_name_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      onClick: () => {
                        setShowCreate(false);
                        setNewName("");
                      },
                      "data-ocid": "library.create_playlist.cancel_button",
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      onClick: handleCreate,
                      disabled: !newName.trim(),
                      "data-ocid": "library.create_playlist.confirm_button",
                      children: "Create"
                    }
                  )
                ] })
              ]
            }
          )
        ]
      }
    ) })
  ] });
}
export {
  LibraryPage as default
};
