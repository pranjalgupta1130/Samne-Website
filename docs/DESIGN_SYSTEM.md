# Samne Design System & Tokens

Welcome to the **Samne Design System**, built specifically for the custom Next.js redevelopment of [samne.in](https://www.samne.in).

This document establishes the official visual rules, tokens, typography scales, reusable component APIs, and motion guidelines.

---

## 1. Strict Brand Palette

Samne’s brand identity reflects the urban energy of Mumbai auto-rickshaws, illuminated clarity, and nocturnal transit. 

**Rule:** Use ONLY the following primary colors. No blues, purples, pinks, greens, or multicoloured gradients are permitted.

| Token Name | Hex Code | Purpose & Application |
|---|---|---|
| **Background Black** | `#050505` | Canvas background across all views (`bg-samne-bg`) |
| **Samne Yellow** | `#F9D447` | **Signature Brand Color**: Primary CTAs, key phrases, active icons, glowing accents (`bg-samne-yellow`, `text-samne-yellow`) |
| **Samne Yellow Hover** | `#E5C038` | Interactive hover state for yellow buttons (`bg-samne-yellowHover`) |
| **Yellow Muted Light** | `rgba(249, 212, 71, 0.12)` | Badge backgrounds and subtle glow surfaces (`bg-samne-yellowLight`) |
| **Primary White** | `#FFFFFF` | Hero titles, high-contrast text, active links (`text-samne-white`) |
| **Off-White** | `#F5F5F5` | Primary body text and content headers (`text-samne-offwhite`) |
| **Card Background** | `#222222` | Cards, feature blocks, content containers (`bg-samne-card`) |
| **Card Hover** | `#2A2A2A` | Interactive hover background for cards (`hover:bg-samne-cardHover`) |
| **Secondary Dark** | `#171717` | Input fields, icon backgrounds, sub-sections (`bg-samne-dark`) |
| **Border Grey** | `#3A3A3A` | Subtle dividers, card borders, inactive inputs (`border-samne-border`) |
| **Muted Text** | `#A6A6A6` | Secondary body text, timestamps, captions (`text-samne-muted`) |

---

## 2. Typography System

The primary typeface is **Plus Jakarta Sans**, a modern, bold geometric sans-serif that delivers exceptional readability against dark backgrounds.

### Hierarchy & Responsive Scale

All headings utilize fluid CSS `clamp()` to scale smoothly between mobile screens and ultra-wide displays:

| Scale Class | Mobile -> Desktop Size | Weight | Tracking | Usage |
|---|---|---|---|---|
| `text-display-2xl` | `clamp(2.5rem, 6vw, 4.5rem)` | 800 (Extrabold) | `-0.03em` | Hero Homepage Headline |
| `text-display-xl` | `clamp(2rem, 5vw, 3.5rem)` | 800 (Extrabold) | `-0.025em` | Page Level Primary H1 |
| `text-display-lg` | `clamp(1.75rem, 4vw, 2.75rem)` | 700 (Bold) | `-0.02em` | Major Section H2 |
| `text-heading-h1` | `clamp(1.75rem, 3.5vw, 2.25rem)`| 700 (Bold) | `-0.02em` | Section H2 alternative |
| `text-heading-h2` | `clamp(1.5rem, 2.75vw, 1.875rem)`| 700 (Bold) | `-0.015em` | Sub-section headings |
| `text-heading-h3` | `clamp(1.25rem, 2vw, 1.5rem)` | 600 (Semibold) | `-0.01em` | Card titles, feature titles |
| `text-heading-h4` | `1.125rem` (18px) | 600 (Semibold) | `-0.005em` | Stat values, small titles |
| `text-body-lg` | `1.125rem` (18px) | 400 (Regular) | `-0.005em` | Hero subtext, lead paragraphs |
| `text-body-md` | `1rem` (16px) | 400 (Regular) | `0` | Standard body copy |
| `text-body-sm` | `0.875rem` (14px) | 400 (Regular) | `0` | Card excerpts, metadata |
| `text-body-xs` | `0.75rem` (12px) | 600 (Semibold) | `+0.02em` | Eyebrow badges, tags, labels |

---

## 3. Reusable Component Library

Import all components directly from `@/components/ui`:

```tsx
import {
  Button,
  Badge,
  Card,
  SectionHeading,
  IconBox,
  ImageContainer,
  Input,
  Textarea,
  Divider,
  CampaignCard,
  ArticleCard,
} from '@/components/ui';
```

### Button (`<Button>`)
- `variant="primary"`: Signature yellow CTA with subtle ambient glow.
- `variant="outline"`: Transparent button with `#3A3A3A` border, shifts to `#F9D447` on hover.
- `variant="secondary"`: Dark slate button with `#3A3A3A` border.
- `variant="link"`: Inline yellow text link with underline animation.
- `size`: `'sm' | 'md' | 'lg'`
- Props: `href`, `iconLeft`, `iconRight`, `isLoading`, `fullWidth`.

### Badge (`<Badge>`)
- `variant="yellow"`: Amber tint with yellow border & text.
- `variant="outline"`: Minimal dark border with muted text.
- `dot`: Optional pulsing yellow status indicator for active fleets or verified metrics.

### Section Heading (`<SectionHeading>`)
Standardized header pattern across all sections:
```tsx
<SectionHeading
  eyebrow="The Fleet Medium"
  title="Your brand at eye-level inside every ride"
  highlightedText="inside every ride"
  description="Captive 18-minute dwell times with zero competing ads."
  align="center"
/>
```

### Card (`<Card>`)
- `variant="feature"`: Padded feature card with hover border highlight.
- `variant="interactive"`: Clickable card with subtle lift and card-hover shadow.
- `glowing`: Adds an illuminated amber border effect matching the in-cabin frame.

### Image Container (`<ImageContainer>`)
- Enforces strict aspect ratios (`video`, `portrait` [3/4 for in-cabin frames], `square`).
- Includes `isAuthentic` tag to distinguish genuine Mumbai fleet photos from concept graphics.

---

## 4. Animation System (Framer Motion)

Import variants from `@/lib/animations`:

```tsx
import { fadeInUp, staggerContainer, staggerItem, scaleOnHover, buttonTapHover } from '@/lib/animations';
```

### Rules & Motion Ethics:
1. **Purposeful over decorative:** Animations only trigger to reveal information hierarchy or indicate interactive affordance.
2. **Restrained Easing:** Standardized on `cubic-bezier(0.16, 1, 0.3, 1)` (out-expo) for smooth, non-bouncy deceleration.
3. **Accessibility:** Automatically disabled via `@media (prefers-reduced-motion: reduce)` in `globals.css`.

---

## 5. Responsive Layout Foundations

- **Max Container Width:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **Breakpoints:**
  - `sm`: 640px (Mobile landscape / small tablets)
  - `md`: 768px (Tablets, navigation drawer breakpoint)
  - `lg`: 1024px (Laptops, multi-column desktop layouts)
  - `xl`: 1280px (Standard desktops)
  - `2xl`: 1536px (High-resolution screens)
