import { Layout } from "@/components/Layout";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const HomePage = lazy(() => import("@/pages/HomePage"));
const SearchPage = lazy(() => import("@/pages/SearchPage"));
const LibraryPage = lazy(() => import("@/pages/LibraryPage"));
const DownloadsPage = lazy(() => import("@/pages/DownloadsPage"));
const PlaylistPage = lazy(() => import("@/pages/PlaylistPage"));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-64">
    <LoadingSpinner size="lg" />
  </div>
);

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  component: Layout,
});

const homeRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const searchRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/search",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SearchPage />
    </Suspense>
  ),
});

const libraryRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/library",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LibraryPage />
    </Suspense>
  ),
});

const downloadsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/downloads",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DownloadsPage />
    </Suspense>
  ),
});

const playlistRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/playlist/$id",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <PlaylistPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  layoutRoute.addChildren([
    homeRoute,
    searchRoute,
    libraryRoute,
    downloadsRoute,
    playlistRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
