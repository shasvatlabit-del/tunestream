import { c as createLucideIcon, j as jsxRuntimeExports, K as create, M as persist } from "./index-B1dkUF4_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode);
function EmptyState({
  icon,
  title,
  description,
  action,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "empty_state",
      className: `flex flex-col items-center justify-center text-center py-16 px-6 gap-4 ${className}`,
      children: [
        icon && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-5xl mb-2", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-foreground font-display text-lg font-semibold", children: title }),
        description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs leading-relaxed", children: description }),
        action && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2", children: action })
      ]
    }
  );
}
const DB_NAME = "tunestream-offline";
const STORE_NAME = "song-blobs";
const DB_VERSION = 1;
function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(STORE_NAME);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function saveSongBlob(videoId, blob) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(blob, videoId);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function getSongBlob(videoId) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(videoId);
    req.onsuccess = () => resolve(req.result ?? null);
    req.onerror = () => reject(req.error);
  });
}
async function deleteSongBlob(videoId) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(videoId);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
const useDownloadsStore = create()(
  persist(
    (set, get) => ({
      downloads: {},
      downloading: /* @__PURE__ */ new Set(),
      addDownload: (song, size) => set((s) => ({
        downloads: {
          ...s.downloads,
          [song.videoId]: { song, downloadedAt: Date.now(), size }
        }
      })),
      removeDownload: (videoId) => set((s) => {
        const next = { ...s.downloads };
        delete next[videoId];
        return { downloads: next };
      }),
      isDownloaded: (videoId) => !!get().downloads[videoId],
      isDownloading: (videoId) => get().downloading.has(videoId),
      setDownloading: (videoId, loading) => set((s) => {
        const next = new Set(s.downloading);
        if (loading) next.add(videoId);
        else next.delete(videoId);
        return { downloading: next };
      }),
      getDownloadedList: () => Object.values(get().downloads).sort(
        (a, b) => b.downloadedAt - a.downloadedAt
      )
    }),
    {
      name: "tunestream-downloads",
      partialize: (s) => ({ downloads: s.downloads })
    }
  )
);
export {
  EmptyState as E,
  LoaderCircle as L,
  deleteSongBlob as d,
  getSongBlob as g,
  saveSongBlob as s,
  useDownloadsStore as u
};
