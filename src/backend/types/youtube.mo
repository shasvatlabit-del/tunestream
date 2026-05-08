module {
  /// A single YouTube search result or trending video entry
  public type SearchResult = {
    videoId : Text;
    title : Text;
    channelTitle : Text;
    duration : Text;
    thumbnailUrl : Text;
  };

  /// Resolved audio stream URL for a video
  public type StreamUrl = {
    videoId : Text;
    url : Text;
    expiresAt : Int; // epoch seconds, 0 if unknown
  };

  /// Full video metadata (superset of SearchResult)
  public type VideoDetails = {
    videoId : Text;
    title : Text;
    channelTitle : Text;
    duration : Text;
    thumbnailUrl : Text;
    description : Text;
    viewCount : Text;
    publishedAt : Text;
  };
};
