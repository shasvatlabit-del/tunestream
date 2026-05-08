import Types "../types/youtube";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import YouTube "../lib/youtube";

mixin () {
  // ------------------------------------------------------------------ //
  // Transform callback — required by IC http-outcalls.                   //
  // ------------------------------------------------------------------ //

  public query func transform(
    input : OutCall.TransformationInput
  ) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // ------------------------------------------------------------------ //
  // Internal helper                                                      //
  // ------------------------------------------------------------------ //

  func get(url : Text) : async Text {
    try {
      await OutCall.httpGetRequest(url, [], transform);
    } catch (_) {
      "";
    };
  };

  // ------------------------------------------------------------------ //
  // Public API                                                           //
  // ------------------------------------------------------------------ //

  /// Search YouTube for videos matching `searchTerm`.
  /// Returns up to 20 results with videoId, title, channelTitle, duration, thumbnailUrl.
  public func searchYouTube(searchTerm : Text) : async [Types.SearchResult] {
    let url = YouTube.buildSearchUrl(searchTerm, 20);
    let raw = await get(url);
    if (raw == "") { return [] };
    YouTube.parseSearchResponse(raw);
  };

  /// Resolve a playable audio stream URL for the given `videoId`.
  /// Returns null when extraction fails (private/unavailable video).
  public func getStreamUrl(videoId : Text) : async ?Types.StreamUrl {
    let url = YouTube.buildVideoUrl(videoId);
    let raw = await get(url);
    if (raw == "") { return null };
    YouTube.parseStreamUrl(videoId, raw);
  };

  /// Fetch current trending / popular music videos.
  public func getTrending() : async [Types.SearchResult] {
    let raw = await get(YouTube.buildTrendingUrl());
    if (raw == "") { return [] };
    YouTube.parseSearchResponse(raw);
  };

  /// Return smart autoplay recommendations based on the currently playing track.
  /// Searches YouTube using title + artist + keywords combined query.
  public func getRecommendations(
    title : Text,
    artist : Text,
    keywords : Text,
  ) : async [Types.SearchResult] {
    let q = artist # " " # title # " " # keywords # " music";
    let url = YouTube.buildSearchUrl(q, 20);
    let raw = await get(url);
    if (raw == "") { return [] };
    YouTube.parseSearchResponse(raw);
  };
};
