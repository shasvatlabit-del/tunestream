import Types "../types/youtube";
import Text "mo:core/Text";
import Nat "mo:core/Nat";

module {

  // ------------------------------------------------------------------ //
  // URL building                                                         //
  // ------------------------------------------------------------------ //

  let invidiousBase = "https://invidious.jing.rocks/api/v1";

  public func buildSearchUrl(searchQuery : Text, _maxResults : Nat) : Text {
    invidiousBase # "/search?q=" # encodeURIComponent(searchQuery) # "&type=video&fields=videoId,title,author,lengthSeconds,videoThumbnails&page=1";
  };

  public func buildTrendingUrl() : Text {
    invidiousBase # "/trending?type=Music&fields=videoId,title,author,lengthSeconds,videoThumbnails";
  };

  public func buildVideoUrl(videoId : Text) : Text {
    invidiousBase # "/videos/" # videoId # "?fields=videoId,title,author,lengthSeconds,videoThumbnails,description,viewCount,published,adaptiveFormats";
  };

  // ------------------------------------------------------------------ //
  // URL encoding                                                         //
  // ------------------------------------------------------------------ //

  public func encodeURIComponent(s : Text) : Text {
    var result = "";
    for (c in s.chars()) {
      result #= encodeChar(c);
    };
    result;
  };

  func encodeChar(c : Char) : Text {
    if (
      (c >= 'A' and c <= 'Z') or
      (c >= 'a' and c <= 'z') or
      (c >= '0' and c <= '9') or
      c == '-' or c == '_' or c == '.' or c == '~'
    ) {
      Text.fromChar(c);
    } else if (c == ' ') { "+" }
    else if (c == '!') { "%21" }
    else if (c == '#') { "%23" }
    else if (c == '$') { "%24" }
    else if (c == '&') { "%26" }
    else if (c == '\'' ) { "%27" }
    else if (c == '(') { "%28" }
    else if (c == ')') { "%29" }
    else if (c == '*') { "%2A" }
    else if (c == '+') { "%2B" }
    else if (c == ',') { "%2C" }
    else if (c == '/') { "%2F" }
    else if (c == ':') { "%3A" }
    else if (c == ';') { "%3B" }
    else if (c == '=') { "%3D" }
    else if (c == '?') { "%3F" }
    else if (c == '@') { "%40" }
    else if (c == '[') { "%5B" }
    else if (c == ']') { "%5D" }
    else { Text.fromChar(c) };
  };

  // ------------------------------------------------------------------ //
  // Minimal JSON field extraction (no library — use text scanning)       //
  // ------------------------------------------------------------------ //

  /// Extract the string value of the first occurrence of `"key":"value"` in json.
  public func extractStringField(json : Text, fieldName : Text) : Text {
    let needle = "\"" # fieldName # "\":";
    let parts = json.split(#text needle);
    ignore parts.next(); // skip everything before the needle
    switch (parts.next()) {
      case null { "" };
      case (?after) {
        let trimmed = after.trimStart(#char ' ');
        if (trimmed.size() == 0) { return "" };
        let firstChar = trimmed.chars().next();
        if (firstChar == ?'\u{22}') {
          // quoted string — take text between first pair of quotes
          let inner = trimmed.trimStart(#char '\u{22}');
          switch (inner.split(#char '\u{22}').next()) {
            case (?val) { val };
            case null { "" };
          };
        } else {
          // number or boolean — take text up to the first delimiter
          switch (trimmed.split(#predicate(func(c) { c == ',' or c == '}' or c == ']' or c == '\n' })).next()) {
            case (?v) { v };
            case null { trimmed };
          };
        };
      };
    };
  };

  /// Extract first URL from a videoThumbnails array block.
  func extractThumbnailUrl(json : Text) : Text {
    // thumbnails look like: "videoThumbnails":[{"quality":"...","url":"..."},...]
    let needle = "\"videoThumbnails\":";
    switch (json.split(#text needle).next()) {
      case null { "" };
      case _ {
        let parts = json.split(#text needle);
        ignore parts.next();
        switch (parts.next()) {
          case null { "" };
          case (?block) {
            // block starts with [{...}, ...] — find first "url":"..."
            extractStringField(block, "url");
          };
        };
      };
    };
  };

  /// Format seconds (as Text number) into "mm:ss".
  func formatDuration(seconds : Text) : Text {
    let secs = switch (Nat.fromText(seconds)) {
      case (?n) { n };
      case null { 0 };
    };
    let mins = secs / 60;
    let rem = secs % 60;
    let minStr = if (mins < 10) { "0" # mins.toText() } else { mins.toText() };
    let secStr = if (rem < 10) { "0" # rem.toText() } else { rem.toText() };
    minStr # ":" # secStr;
  };

  // ------------------------------------------------------------------ //
  // JSON array splitting                                                 //
  // ------------------------------------------------------------------ //

  /// Split a top-level JSON array text into individual object strings.
  /// Handles nesting by counting braces.
  func splitJsonObjects(arrayText : Text) : [Text] {
    var objects : [Text] = [];
    var depth = 0;
    var current = "";
    var inString = false;
    var prevChar : Char = ' ';

    for (c in arrayText.chars()) {
      if (inString) {
        current #= Text.fromChar(c);
        if (c == '\u{22}' and prevChar != '\\') {
          inString := false;
        };
      } else {
        if (c == '\u{22}') {
          inString := true;
          current #= Text.fromChar(c);
        } else if (c == '{') {
          depth += 1;
          current #= Text.fromChar(c);
        } else if (c == '}') {
          depth -= 1;
          current #= Text.fromChar(c);
          if (depth == 0 and current.size() > 2) {
            objects := objects.concat([current]);
            current := "";
          };
        } else {
          if (depth > 0) {
            current #= Text.fromChar(c);
          };
        };
      };
      prevChar := c;
    };
    objects;
  };

  // ------------------------------------------------------------------ //
  // Response parsers                                                     //
  // ------------------------------------------------------------------ //

  /// Parse Invidious /search JSON array into SearchResult records.
  public func parseSearchResponse(raw : Text) : [Types.SearchResult] {
    let objects = splitJsonObjects(raw);
    objects.filterMap<Text, Types.SearchResult>(
      func(obj : Text) : ?Types.SearchResult {
        let videoId = extractStringField(obj, "videoId");
        if (videoId == "") return null;
        let title = extractStringField(obj, "title");
        let channelTitle = extractStringField(obj, "author");
        let durationRaw = extractStringField(obj, "lengthSeconds");
        let duration = if (durationRaw == "") "0:00" else formatDuration(durationRaw);
        let thumbnailUrl = extractThumbnailUrl(obj);
        ?{ videoId; title; channelTitle; duration; thumbnailUrl };
      }
    );
  };

  /// Parse Invidious /videos/{id} JSON for adaptiveFormats to get audio stream URL.
  public func parseStreamUrl(videoId : Text, raw : Text) : ?Types.StreamUrl {
    // Find adaptiveFormats array and look for audio-only (mimeType contains "audio")
    let needle = "\"adaptiveFormats\":";
    let parts = raw.split(#text needle);
    ignore parts.next(); // before
    switch (parts.next()) {
      case null { null };
      case (?block) {
        let objs = splitJsonObjects(block);
        // Pick first audio-only format (mimeType starts with audio/)
        var found : ?Text = null;
        for (obj in objs.values()) {
          let mimeType = extractStringField(obj, "mimeType");
          if (found == null and mimeType.contains(#text "audio")) {
            let url = extractStringField(obj, "url");
            if (url != "") {
              found := ?url;
            };
          };
        };
        switch (found) {
          case null { null };
          case (?url) {
            ?{ videoId; url; expiresAt = 0 };
          };
        };
      };
    };
  };

  /// Parse Invidious /videos/{id} JSON for full VideoDetails.
  public func parseVideoDetails(raw : Text) : ?Types.VideoDetails {
    let videoId = extractStringField(raw, "videoId");
    if (videoId == "") { return null };
    let durationRaw = extractStringField(raw, "lengthSeconds");
    ?{
      videoId;
      title = extractStringField(raw, "title");
      channelTitle = extractStringField(raw, "author");
      duration = if (durationRaw == "") { "0:00" } else { formatDuration(durationRaw) };
      thumbnailUrl = extractThumbnailUrl(raw);
      description = extractStringField(raw, "description");
      viewCount = extractStringField(raw, "viewCount");
      publishedAt = extractStringField(raw, "published");
    };
  };

};
