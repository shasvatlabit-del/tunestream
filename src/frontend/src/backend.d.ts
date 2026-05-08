import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface StreamUrl {
    url: string;
    expiresAt: bigint;
    videoId: string;
}
export interface SearchResult {
    title: string;
    duration: string;
    channelTitle: string;
    thumbnailUrl: string;
    videoId: string;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface backendInterface {
    getRecommendations(title: string, artist: string, keywords: string): Promise<Array<SearchResult>>;
    getStreamUrl(videoId: string): Promise<StreamUrl | null>;
    getTrending(): Promise<Array<SearchResult>>;
    searchYouTube(searchTerm: string): Promise<Array<SearchResult>>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
}
