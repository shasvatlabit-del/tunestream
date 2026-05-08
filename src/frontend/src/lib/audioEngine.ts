import type { PlayerSong } from "@/store/playerStore";

type AudioEventCallback = () => void;
type TimeUpdateCallback = (currentTime: number, duration: number) => void;
type ErrorCallback = (error: string) => void;

class AudioEngine {
  private audio: HTMLAudioElement;
  private onEndedCb: AudioEventCallback | null = null;
  private onTimeUpdateCb: TimeUpdateCallback | null = null;
  private onErrorCb: ErrorCallback | null = null;
  private onLoadStartCb: AudioEventCallback | null = null;
  private onCanPlayCb: AudioEventCallback | null = null;
  private currentSong: PlayerSong | null = null;

  constructor() {
    this.audio = new Audio();
    this.audio.preload = "auto";
    this.audio.crossOrigin = "anonymous";
    this.bindEvents();
  }

  private bindEvents() {
    this.audio.addEventListener("ended", () => this.onEndedCb?.());
    this.audio.addEventListener("timeupdate", () => {
      this.onTimeUpdateCb?.(this.audio.currentTime, this.audio.duration || 0);
    });
    this.audio.addEventListener("loadstart", () => this.onLoadStartCb?.());
    this.audio.addEventListener("canplay", () => this.onCanPlayCb?.());
    this.audio.addEventListener("error", () => {
      const err = this.audio.error;
      const msg = err ? `Audio error: ${err.message}` : "Unknown audio error";
      this.onErrorCb?.(msg);
    });
  }

  setSource(url: string) {
    this.audio.src = url;
    this.audio.load();
  }

  play(): Promise<void> {
    return this.audio.play();
  }

  pause() {
    this.audio.pause();
  }

  seek(time: number) {
    this.audio.currentTime = time;
  }

  setVolume(volume: number) {
    this.audio.volume = Math.max(0, Math.min(1, volume));
  }

  get currentTime(): number {
    return this.audio.currentTime;
  }

  get duration(): number {
    return this.audio.duration || 0;
  }

  get paused(): boolean {
    return this.audio.paused;
  }

  onEnded(cb: AudioEventCallback) {
    this.onEndedCb = cb;
  }
  onTimeUpdate(cb: TimeUpdateCallback) {
    this.onTimeUpdateCb = cb;
  }
  onError(cb: ErrorCallback) {
    this.onErrorCb = cb;
  }
  onLoadStart(cb: AudioEventCallback) {
    this.onLoadStartCb = cb;
  }
  onCanPlay(cb: AudioEventCallback) {
    this.onCanPlayCb = cb;
  }

  updateMediaSession(song: PlayerSong) {
    this.currentSong = song;
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title,
      artist: song.channelTitle,
      artwork: [
        { src: song.thumbnailUrl, sizes: "256x256", type: "image/jpeg" },
        { src: song.thumbnailUrl, sizes: "512x512", type: "image/jpeg" },
      ],
    });
  }

  setMediaSessionHandlers(
    onPlay: () => void,
    onPause: () => void,
    onNext: () => void,
    onPrev: () => void,
  ) {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.setActionHandler("play", onPlay);
    navigator.mediaSession.setActionHandler("pause", onPause);
    navigator.mediaSession.setActionHandler("nexttrack", onNext);
    navigator.mediaSession.setActionHandler("previoustrack", onPrev);
    navigator.mediaSession.setActionHandler("seekto", (details) => {
      if (details.seekTime !== undefined) this.seek(details.seekTime);
    });
  }

  updateMediaSessionPosition() {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.setPositionState({
        duration: this.duration || 0,
        playbackRate: this.audio.playbackRate,
        position: this.currentTime,
      });
    } catch {
      // position state may fail before duration is known
    }
  }

  destroy() {
    this.audio.pause();
    this.audio.src = "";
    this.currentSong = null;
  }
}

export const audioEngine = new AudioEngine();
