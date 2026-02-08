# vTrade Design System Documentation

This document outlines the design language, color palette, typography, and component styling used in the vTrade application. The current design direction follows a **Neo-Brutalist** aesthetic, emphasizing clarity, high contrast, and sharp, functional UI elements.

## 1. Design Philosophy

- **Sharp & Functional**: `border-radius: 0px`. No round corners. Everything is rectilinear and precise.
- **High Contrast**: Bold borders (`border: 1px` or `2px solid`) and clear separation between elements.
- **Grid-Based**: Uses a dot grid pattern background to emphasize structure and precision.
- **Direct & Honest**: Uses raw colors and straightforward typography.

## 2. Typography

We use the **Inter** typeface (via `next/font/google`) for maximum readability and a clean, modern look.

- **Family**: Inter (`sans-serif`)
- **Weights**: Standard weights (400, 500, 600, 700).
- **Features**: `tnum` (tabular nums) recommended for financial data.

## 3. Color Palette

The color system supports both **Light** and **Dark** modes, with a strong preference for dark mode as the default experience.

### Brand Colors
- **Primary**: `Orange-600` (#ea580c) - Used for primary actions, highlights, and focus states.
- **Primary Foreground**: `White` (#ffffff).

### Neutral & Backgrounds

#### Light Mode (Neo-Brutalist Light)
- **Background**: `Stone-50` (#fafaf9).
- **Card**: `White` (#ffffff).
- **Foreground**: `Black` (#000000).
- **Border**: `Black` (#000000) - High contrast borders are key.
- **Muted**: `Stone-100` (#f5f5f4).

#### Dark Mode (Neo-Brutalist Dark)
- **Background**: `Black` (#000000) - Pure black for deep contrast.
- **Card**: `Black` (#000000).
- **Foreground**: `Stone-50` (#fafaf9).
- **Border**: `Neutral-700` (#404040).
- **Muted**: `Stone-900` (#1c1917).

### Feedback Colors
- **Destructive**: `Red-500` / `Red-900` (Light/Dark).
- **Success**: `Green-600` / `Green-900` (Light/Dark).

## 4. Components & Styling

### Shadows (Hard Shadows)
We use hard, non-blurred shadows to give depth without softening the edges.
- **Class**: `.sharp-shadow`
- **Value**: `4px 4px 0px 0px var(--border)`
- **Hover**: Usually translates the element (`-translate-x-1 -translate-y-1`) to simulate pressing or lifting.

### Borders
- **Thickness**: `1px` or `2px`.
- **Color**: `var(--border)`.
- **Radius**: `0px` (Strictly enforced).

### Patterns
- **Dot Grid**: A background pattern used subtly (`opacity-10` to `opacity-15`) to add texture without noise.
  - Class: `.bg-grid-pattern`
  - Implementation: `radial-gradient(circle, var(--border) 1px, transparent 1px)`.

## 5. Layout Structure

- **Navbar**: Fixed top navigation.
- **Container**: Centered max-width containers for content.
- **Grid**: Heavy use of CSS Grid and Flexbox for structured layouts.

---

*Verified against `app/globals.css` configuration.*
