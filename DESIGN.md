---
name: Dual Boot Portfolio
description: A high-fidelity retro design system showcasing Windows XP Luna and Artix Linux (Sway WM) environments.
colors:
  xp-blue-dark: "#0058e6"
  xp-blue-medium: "#0054e3"
  xp-blue-light: "#3a93ff"
  xp-blue-border: "#0855dc"
  xp-dialog-bg: "#ece9d8"
  xp-dialog-shadow: "#707070"
  xp-dialog-highlight: "#ffffff"
  xp-start-green-dark: "#3c813c"
  xp-start-green-light: "#5eaf5e"
  xp-tray-blue: "#0f3db4"
  xp-tray-light: "#1e60f0"
  tokyo-night-bg: "#0f0d19"
  tokyo-night-accent-blue: "#5c8cf4"
  tokyo-night-accent-pink: "#c9758a"
  tokyo-night-cyan: "#00f0ff"
  tokyo-night-green: "#a9ff68"
typography:
  display:
    fontFamily: "Share Tech Mono, Consolas, Courier New, monospace"
    fontSize: "18px"
    fontWeight: "bold"
  body:
    fontFamily: "Tahoma, Segoe UI, Arial, sans-serif"
    fontSize: "11px"
    lineHeight: "1.4"
  terminal:
    fontFamily: "Consolas, Courier New, monospace"
    fontSize: "12px"
rounded:
  sm: "2px"
  md: "3px"
  lg: "5px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "15px"
  lg: "30px"
components:
  button-start:
    backgroundColor: "{colors.xp-start-green-light}"
    textColor: "#ffffff"
    rounded: "{rounded.lg}"
    padding: "0 15px 0 8px"
  button-win:
    rounded: "{rounded.md}"
    padding: "0"
  linux-tile:
    backgroundColor: "{colors.tokyo-night-bg}"
    rounded: "{rounded.md}"
---

# Design System: Dual Boot Portfolio

## 1. Overview

**Creative North Star: "Retro Dual Boot System"**

This system represents a high-fidelity visual emulation of two contrasting operating systems: the bright, consumer-friendly Windows XP Luna Blue desktop environment (circa 2001) and a sleek, developer-focused Artix Linux Sway Tiling Window Manager environment using the Tokyo Night color scheme.

The interface values tactile and functional fidelity over flat abstractions. Clickable items depress, windows drag by their titles, the console outputs lines sequentially, and classic system chime audio triggers on events. It explicitly rejects modern SaaS clichés: there are no generic card grids, cream-colored backgrounds with thin lowercase keywords, or gradient texts.

**Key Characteristics:**
- **OS Duality**: Contrast between the blue-green organic Windows desktop and the dark, glowing monospace terminal workspaces.
- **Micro-Interactions**: Instant transform scale `:active` responses, custom cursors, and spatial modal entrances.
- **Audio Feedback**: Context-aware synthesized system sounds (bios beep, startup chime, error sound, music player).

## 2. Colors

The system implements two distinct color palettes corresponding to each booted operating system.

### Primary
- **Luna Blue** (`#0054e3`): The iconic background gradient of the XP window titlebars and taskbar.
- **Tokyo Night Indigo** (`#0f0d19`): Deep indigo-black background for Linux workspaces.

### Secondary
- **Start Green** (`#5eaf5e`): Saturated green for the iconic Windows "start" button.
- **Neon Blue** (`#5c8cf4`): Border highlights for the active Sway WM Linux tiles.
- **Neon Pink** (`#c9758a`): Hover and diagnostic highlight for the Sway WM environment.

### Neutral
- **XP Dialog Gray** (`#ece9d8`): Classic warm gray background for XP windows and controls.
- **Dialog Highlight** (`#ffffff`): Pure white bevel highlight.
- **Dialog Shadow** (`#707070`): Bevel shadow tone for 3D UI borders.
- **Monochrome Ink** (`#000000` / `#ffffff`): Text color corresponding to the active environment's readability needs.

**The Contrast Rule.** Under no circumstances should body text fall below a 4.5:1 contrast ratio. Subtitles in the XP dialog must be dark gray (`#555` or darker) to maintain readability.

## 3. Typography

**Display Font:** Share Tech Mono
**Body Font:** Tahoma (with Segoe UI and Arial fallbacks)
**Label/Mono Font:** Consolas (with Courier New and monospace fallbacks)

**Character:** Windows XP UI relies on highly condensed, crisp aliased system typography (Tahoma, 11px) to preserve period-accuracy, while Linux uses monospace fonts (Consolas/Share Tech Mono) to emphasize a raw development terminal aesthetic.

### Hierarchy
- **Display** (bold, 18px, line-height 1.2): Main titles, such as the profile name `.profile-name`.
- **Headline** (bold, 12px, line-height 1.4): Section headers, start menu user profile title.
- **Body** (normal, 11px, line-height 1.4): Standard dialog text, descriptions, and lists.
- **Label** (normal, 10px, uppercase): Small helper text and secondary labels.
- **Terminal** (normal, 12px, line-height 1.3): Live input, Neofetch logs, and cow text.

## 4. Elevation

Depth is expressed through physical borders rather than modern smooth shadows.

### Shadow Vocabulary
- **XP Outset Border** (3D Bevel): Double highlight/shadow bevel lines to lift elements off the page.
- **XP Dialog Shadow** (`box-shadow: 2px 4px 10px rgba(0,0,0,0.3)`): Ambient window shadows to establish layered window overlap.
- **Linux Tile Glow** (`box-shadow: 0 4px 10px rgba(0,0,0,0.4)`): Ambient dark glow.

**The Tactile Bevel Rule.** Elements in XP are either outset (buttons, tabs at rest) or inset (text inputs, panels). Depth is defined by light source directions (top-left light, bottom-right dark).

## 5. Components

### Windows
- **Corner Style**: Rounded header (5px radius), flat footer (0px radius) for XP. Flat corners for Linux.
- **Body**: XP windows use dialog gray (`#ece9d8`) with outset titlebars and inset bodies.
- **Active State**: Windows can be dragged, minimized, and closed. When active, they scale-press on close buttons and display taskbar tabs.

### Buttons
- **Start Button**: Thick rounded green button (`#5eaf5e`) with bold lowercase italic "start" label and custom Windows flag.
- **XP Outset Button**: Dialog gray body with white top-left outset highlights and dark gray bottom-right shadows. Scales down (`scale(0.97)`) on active click.
- **Linux Terminal Button**: Flat dark blue/indigo button that scale-presses (`scale(0.95)`) on click and changes border-color on hover.

### Navigation
- **Start Menu**: Classic XP split menu. Left panel shows pinned program shortcuts with icons; right panel shows folders (My Documents, Control Panel) on a clean background.

## 6. Do's and Don'ts

### Do
- **Do** use `text-wrap: balance` on headers and titles to prevent bad orphans.
- **Do** support `prefers-reduced-motion` media queries to immediately halt console transitions, record spins, and tile delays.
- **Do** trigger audio beeps and startup chords on click/boot events.

### Don't
- **Don't** use side-stripe borders (e.g. `border-left: 2px solid #5c8cf4`) on CV projects or cards. Use a subtle background tint instead.
- **Don't** use modern gradient text (`background-clip: text`) or glassmorphism blurs on classic retro XP elements.
- **Don't** allow header words to overflow the screen width. Use clamp sizes and test mobile breakpoints.
