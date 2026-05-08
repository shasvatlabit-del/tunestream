# Design Brief: TuneStream

## Brand & Purpose
Premium Spotify-style dark music web app. Sophisticated, minimal, high-contrast. Designed for iOS-inspired smoothness and Android-responsive performance. Music discovery and streaming interface with album-grid showcase and sticky mini-player.

## Visual Direction
**Tone:** Luxury minimalism. Refined, tech-forward, premium.
**Differentiation:** Vibrant green accent against deep blacks. Glassmorphism overlays on album art. Intentional spacing rhythm. High-contrast typography for readability.

## Color Palette (OKLCH)

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Background | `0.99 0 0` | `0.09 0 0` | Page base, near-black in dark mode |
| Foreground | `0.15 0 0` | `0.95 0 0` | Text, high contrast white in dark |
| Card | `1.0 0 0` | `0.14 0 0` | Album cards, song results containers |
| Primary | `0.67 0.22 142` | `0.67 0.22 142` | Play button, accent highlights, active states |
| Secondary | `0.95 0 0` | `0.20 0 0` | Secondary text, muted elements |
| Muted | `0.95 0 0` | `0.25 0 0` | Tertiary UI, timestamps, metadata |
| Border | `0.9 0 0` | `0.20 0 0` | Card borders, dividers |
| Destructive | `0.55 0.22 25` | `0.65 0.19 22` | Error states, warnings |

## Typography

| Usage | Font | Scale | Weight |
|-------|------|-------|--------|
| Headlines | Space Grotesk | 32–48px | 700–800 |
| Subheads | Space Grotesk | 18–24px | 600 |
| Body text | Figtree | 14–16px | 400–500 |
| Labels | Figtree | 12–14px | 500 |
| Code/timestamps | JetBrains Mono | 12px | 400 |

## Elevation & Depth

| Element | Treatment |
|---------|----------|
| Cards | `shadow-md`, 1px border `border-border`, 4px border-radius |
| Mini-player | `shadow-lg`, sticky bottom, glassmorphism backdrop |
| Full player | Full-screen modal, album art with 24px border-radius, overlay gradient |
| Buttons | Elevated on hover, transition 0.2s cubic-bezier(0.4, 0, 0.2, 1) |

## Structural Zones

| Zone | Treatment | Notes |
|------|-----------|-------|
| Header/Navigation | `bg-background` with `border-b border-border`, sticky top-0 | Search input, back button, title |
| Main Content | `bg-background` | Grid/list of song results |
| Mini-player | `bg-card` with glassmorphism, sticky bottom-0 | Album art, title, progress bar, controls |
| Modal (full player) | Overlay on main content, album art dominant | Seek bar, playback controls, metadata |
| Footer (if playlist view) | `bg-secondary/20` with `border-t border-border` | Download count, playlist info |

## Spacing & Rhythm

- **Gap between cards:** 16px (mobile), 20px (tablet/desktop)
- **Card padding:** 12px internal
- **Page margins:** 16px (mobile), 24px (tablet), 32px (desktop)
- **Mini-player height:** 72px (includes padding)
- **Border radius tokens:** 0, 4px (sm), 8px (md), 12px (lg), 24px (full for album art)

## Component Patterns

| Component | Behavior |
|-----------|----------|
| Song card | Tap → full player modal opens. Long-press → add to playlist. Hover → subtle shadow lift. |
| Search input | Debounced YouTube search. Clear button on focus. |
| Mini-player | Swipe up → expand full player. Tap anywhere → focus controls. Persist during navigation. |
| Play button | `bg-primary`, tap → fade-out. Rounded-full, large hit area (48px). |
| Progress bar | Smooth scrub, thumb centered, high contrast. |

## Motion & Animation

| Trigger | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Card mount | Fade-in + subtle scale | 0.3s | cubic-bezier(0.4, 0, 0.2, 1) |
| Button press | Tap feedback (0.98 scale) | 0.15s | cubic-bezier(0.4, 0, 0.2, 1) |
| Mini-player open | Slide up + fade | 0.4s | cubic-bezier(0.4, 0, 0.2, 1) |
| Seek drag | Real-time waveform update | Instant | N/A |
| Transition between views | Fade between route layers | 0.2s | cubic-bezier(0.4, 0, 0.2, 1) |

## Constraints

- **Mobile-first:** Design for 375px width. Scale up to 768px, 1024px, 1440px.
- **Dark mode only:** No light theme toggle.
- **Contrast:** AA+ for all text on backgrounds. Vibrant green primary (#1db954 equivalent) tested for readability.
- **Performance:** Lazy-load album art. Debounce search. Preload mini-player.
- **Accessibility:** Focus rings in primary color. Semantic HTML. ARIA labels for skip buttons.

## Signature Detail

**Glassmorphism overlay on album art in full player.** Semi-transparent frosted glass effect (backdrop-blur-md, bg-black/10) layered over album thumbnail, with metadata gradient from transparent → black at bottom. Reinforces premium, modern aesthetic without sacrificing readability.
