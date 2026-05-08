import { createActor } from "@/backend";
import type { SearchResult, StreamUrl } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export type { SearchResult, StreamUrl };

export function useYouTubeSearch(query: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SearchResult[]>({
    queryKey: ["youtube-search", query],
    queryFn: async () => {
      if (!actor || !query.trim()) return [];
      return actor.searchYouTube(query);
    },
    enabled: !!actor && !isFetching && query.trim().length > 0,
    staleTime: 5 * 60 * 1000,
  });
}

export function useStreamUrl(videoId: string | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<StreamUrl | null>({
    queryKey: ["stream-url", videoId],
    queryFn: async () => {
      if (!actor || !videoId) return null;
      return actor.getStreamUrl(videoId);
    },
    enabled: !!actor && !isFetching && !!videoId,
    staleTime: 4 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
}

export function useTrending() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SearchResult[]>({
    queryKey: ["trending"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTrending();
    },
    enabled: !!actor && !isFetching,
    staleTime: 10 * 60 * 1000,
  });
}

export function useRecommendations(
  title: string,
  artist: string,
  keywords: string,
  enabled = true,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SearchResult[]>({
    queryKey: ["recommendations", title, artist, keywords],
    queryFn: async () => {
      if (!actor || !title) return [];
      return actor.getRecommendations(title, artist, keywords);
    },
    enabled: !!actor && !isFetching && enabled && !!title,
    staleTime: 5 * 60 * 1000,
  });
}
