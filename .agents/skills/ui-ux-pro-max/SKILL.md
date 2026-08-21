---
name: ui-ux-pro-max
description: Design Intelligence for UI/UX. A comprehensive skill providing premium UI styles, curated color palettes, modern font pairings, component patterns, chart types, and UX guidelines. Use when building or improving web interfaces, landing pages, dashboards, SaaS products, or any user-facing application. Triggers on requests for beautiful UI, modern design, premium aesthetics, color schemes, typography choices, layout patterns, or design system creation.
---

# UI UX Pro Max — Design Intelligence Skill

> Source: https://ui-ux-pro-max-skill.nextlevelbuilder.io/
> A searchable database of UI styles, color palettes, font pairings, chart types, and UX guidelines.

## Overview

This skill provides a curated collection of premium design patterns, color palettes, typography pairings, component architectures, and UX guidelines. Use it as your design reference when building any user-facing web application.

---

## 1. Typography System

### Recommended Font Pairings

| Heading Font | Body Font | Use Case | Google Fonts Import |
|---|---|---|---|
| **Space Grotesk** (400-700) | **DM Sans** (400-700) | SaaS, Tech, Dashboards | `family=DM+Sans:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700` |
| **Inter** (400-700) | **Inter** (400-500) | Clean, Minimal, Enterprise | `family=Inter:wght@400;500;600;700` |
| **Outfit** (400-700) | **DM Sans** (400-500) | Modern, Startup | `family=Outfit:wght@400;500;600;700&family=DM+Sans:wght@400;500` |
| **Poppins** (500-700) | **Open Sans** (400-500) | Friendly, Approachable | `family=Poppins:wght@500;600;700&family=Open+Sans:wght@400;500` |
| **Fredoka** (400-600) | **DM Sans** (400-500) | Playful, Kids, Casual | `family=Fredoka:wght@400;500;600&family=DM+Sans:wght@400;500` |

### Typography Scale

```css
/* Responsive heading sizes */
h1: text-3xl sm:text-4xl md:text-5xl lg:text-6xl  /* 1.875rem → 3.75rem */
h2: text-2xl sm:text-3xl md:text-4xl               /* 1.5rem → 2.25rem */
h3: text-xl font-bold                               /* 1.25rem */
h4: text-lg font-semibold                            /* 1.125rem */

/* Body text */
body: text-base (1rem/16px)
small: text-sm (0.875rem/14px)
caption: text-xs (0.75rem/12px)
micro: text-[11px] or text-[10px]

/* Font weights */
Regular: 400  |  Medium: 500  |  Semibold: 600  |  Bold: 700  |  Extrabold: 800
```

### CSS Implementation

```css
body {
  font-family: 'DM Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Space Grotesk', sans-serif;
}
```

---

## 2. Color Palettes

### Palette 1: Indigo SaaS (AI Chatbot / Developer Tools)

```css
--primary: #6366F1;       /* Indigo */
--primary-dark: #4F46E5;
--secondary: #10B981;     /* Emerald */
--bg: #F5F5F5;
--bg-white: #FFFFFF;
--text: #111827;
--text-muted: #6B7280;
--border: #E5E7EB;
```

### Palette 2: Blue Professional (Enterprise / Business)

```css
--primary: #2563EB;       /* Blue 600 */
--primary-dark: #1D4ED8;
--secondary: #F97316;     /* Orange accent */
--bg: #F8FAFC;
--bg-white: #FFFFFF;
--text: #0F172A;
--text-muted: #64748B;
--border: #E2E8F0;
```

### Palette 3: Aurora Dark (Creative / Image Gen)

```css
--primary: #8B5CF6;       /* Violet */
--primary-light: #A78BFA;
--accent-pink: #EC4899;
--accent-cyan: #06B6D4;
--bg: #0D0D1A;
--bg-card: #1A1A2E;
--bg-card-hover: #252540;
--text: #F8FAFC;
--text-muted: #94A3B8;
--border: rgba(255, 255, 255, 0.1);
```

### Palette 4: Warm Organic (Writing / Content)

```css
--primary: #2563EB;
--bg: #FFFBF5;
--bg-white: #FFFFFF;
--bg-warm: #FFF7ED;
--text: #1E293B;
--text-muted: #64748B;
--border: #E2E8F0;
```

### Palette 5: Cybersecurity Dark

```css
--primary-cyan: #22D3EE;
--primary-emerald: #10B981;
--danger: #F43F5E;
--bg: #0A0E1A;
--bg-card: #111827;
--text: #F1F5F9;
--text-muted: #94A3B8;
--border: rgba(255, 255, 255, 0.08);
```

### Palette 6: Crypto/Finance Dark

```css
--primary: #627EEA;       /* Ethereum blue */
--accent-btc: #F7931A;    /* Bitcoin orange */
--accent-green: #27C93F;
--bg: #0A0E27;
--bg-card: #111836;
--text: #E2E8F0;
--text-muted: #94A3B8;
--border: rgba(255, 255, 255, 0.1);
```

---

## 3. Gradient Systems

### Primary Gradients

```css
/* Standard brand gradient */
.gradient-primary {
  background: linear-gradient(135deg, var(--primary), #818CF8);
}

/* Blue professional */
.gradient-primary {
  background: linear-gradient(to right, #2563EB, #3B82F6);
}

/* Aurora / Creative */
.gradient-aurora {
  background: linear-gradient(135deg, #8B5CF6, #EC4899, #06B6D4);
}

/* Cybersecurity */
.gradient-cyber {
  background: linear-gradient(135deg, #22D3EE, #10B981);
}
```

### Text Gradients

```css
.gradient-text {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### Glow Effects

```css
.glow-primary {
  box-shadow: 0 0 40px rgba(99, 102, 241, 0.15);
}

.glow-purple {
  box-shadow: 0 0 60px rgba(139, 92, 246, 0.2);
}

.glow-cyan {
  box-shadow: 0 0 40px rgba(6, 182, 212, 0.15);
}
```

---

## 4. Component Patterns

### Cards

```css
/* Glass Card */
.card {
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-radius: 1rem;
  transition: all 0.2s ease;
}

/* Hover Card */
.card-hover:hover {
  border-color: var(--primary);
  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.1);
}

/* Glass Card (Dark Mode) */
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(24px);
  border-radius: 1rem;
}
```

### Buttons

```css
/* Primary CTA */
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.875rem 2rem;
  background: linear-gradient(to right, var(--primary), var(--primary-light));
  color: white;
  font-weight: 600;
  border-radius: 0.75rem;
  transition: all 0.2s ease;
  cursor: pointer;
  border: none;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(var(--primary-rgb), 0.3);
}

/* Secondary/Ghost */
.btn-secondary {
  padding: 0.875rem 2rem;
  background: transparent;
  border: 2px solid var(--border);
  color: var(--text);
  font-weight: 600;
  border-radius: 1rem;
  transition: all 0.2s ease;
  cursor: pointer;
}

.btn-secondary:hover {
  border-color: var(--primary);
  color: var(--primary);
}
```

### Input Fields

```css
.input-field {
  width: 100%;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  padding: 0.75rem 1rem;
  color: var(--text);
  transition: border-color 0.2s;
}

.input-field:focus {
  outline: none;
  border-color: var(--primary);
}

.input-field::placeholder {
  color: var(--text-muted);
}
```

### Badges / Pills

```css
.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 0.75rem;
  border-radius: 9999px;
  background: rgba(var(--primary-rgb), 0.1);
  color: var(--primary);
  font-size: 0.875rem;
  font-weight: 500;
}
```

### Navigation Bar

```css
nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background: rgba(var(--bg-rgb), 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

/* Nav container: max-w-6xl, h-16, flex items-center justify-between */
/* Nav links: text-sm, text-muted, hover:text, transition-colors */
```

---

## 5. Animation Patterns

### Micro-Animations

```css
/* Typing cursor */
.typing-cursor {
  animation: pulse-soft 1s ease-in-out infinite;
}

@keyframes pulse-soft {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

/* Typing dots */
@keyframes typing-dot {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-4px); }
}

.typing-dot {
  animation: typing-dot 1.4s ease-in-out infinite;
}
.typing-dot:nth-child(2) { animation-delay: 0.2s; }
.typing-dot:nth-child(3) { animation-delay: 0.4s; }

/* Float animation */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

/* Aurora background glow */
@keyframes aurora-bg {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -20px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}

.aurora-bg {
  animation: aurora-bg 8s ease-in-out infinite;
}

/* Slide up entrance */
@keyframes slide-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.slide-up {
  animation: slide-up 0.5s ease-out forwards;
}
```

### Hover Effects

```css
/* Button lift */
.hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

/* Card scale */
.hover-scale:hover {
  transform: scale(1.05);
  transition: transform 0.3s ease;
}

/* Icon container grow */
.group:hover .group-icon {
  transform: scale(1.1);
  transition: transform 0.3s ease;
}
```

### Accessibility: Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 6. Layout Patterns

### Hero Section

```
┌─────────────────────────────────────────────┐
│  [Badge: "Powered by X"]                    │
│                                             │
│  Heading with <span gradient>Highlight</span>│
│                                             │
│  Subtitle paragraph (max-w-2xl, text-muted)  │
│                                             │
│  [Primary CTA]  [Secondary CTA]             │
│                                             │
│  ┌─────────────────────────────────────┐    │
│  │   Interactive Demo / Preview Card   │    │
│  └─────────────────────────────────────┘    │
│                                             │
│  Stats row: 10M+ | 500K+ | 50+ | <10s      │
└─────────────────────────────────────────────┘
```

### Features Grid

```
Section title with gradient text + subtitle

┌──────┐  ┌──────┐  ┌──────┐
│ Icon │  │ Icon │  │ Icon │
│Title │  │Title │  │Title │
│ Desc │  │ Desc │  │ Desc │
└──────┘  └──────┘  └──────┘
┌──────┐  ┌──────┐  ┌──────┐
│ Icon │  │ Icon │  │ Icon │
│Title │  │Title │  │Title │
│ Desc │  │ Desc │  │ Desc │
└──────┘  └──────┘  └──────┘

Grid: grid md:grid-cols-2 lg:grid-cols-3 gap-6
```

### Pricing Section

```
3-column grid with center card "popular" highlighted
- Ring border on popular: ring-2 ring-primary
- "Most Popular" badge: absolute -top-3, gradient pill
- Check icons for feature lists
- Primary button on popular, secondary on others
```

### Dashboard 3-Column Layout

```
┌──────────┬──────────┬──────────┐
│  Assets  │Telemetry │Incidents │
│  Panel   │  Engine  │  Feed    │
│ (1 col)  │ (1 col)  │ (1 col)  │
└──────────┴──────────┴──────────┘

Grid: grid lg:grid-cols-3 gap-6
```

### Footer Pattern

```
┌─────────────────────────────────────────────┐
│ ┌──────┬────────┬────────┬────────┬────────┐│
│ │Logo  │Product │Resource│Company │ Legal  ││
│ │Desc  │Links   │Links   │Links   │ Links  ││
│ │Social│        │        │        │        ││
│ └──────┴────────┴────────┴────────┴────────┘│
│ ─────────────────────────────────────────── │
│ © 2024 Company.          All systems online  │
└─────────────────────────────────────────────┘
```

---

## 7. Page Templates Available

These are complete pre-built design references:

| # | Template | Theme | Key Features |
|---|----------|-------|-------------|
| 1 | **AI Chatbot SaaS** (NexusAI) | Light, Indigo | Chat demo, features grid, pricing, code snippet |
| 2 | **AI Image Generator** (ImagineAI) | Dark Aurora | Prompt input, gallery masonry, style picker, credit pricing |
| 3 | **AI Writing Tool** (WriteAI) | Light, Blue | Live typing demo, use cases tabs, integrations grid |
| 4 | **Cybersecurity Dashboard** | Dark, Cyan/Emerald | 3-col dashboard, threat graph, ticker, real-time stats |
| 5 | **Crypto/Finance** | Dark, Purple/Orange | Portfolio cards, charts, market data |
| 6 | **E-commerce** | Light, Clean | Product cards, cart, checkout flow |
| 7 | **Portfolio** | Minimal | Project showcase, about, contact |
| 8 | **Blog/CMS** | Light, Warm | Article cards, category filter, reading view |

---

## 8. UX Guidelines

### Design Principles

1. **Rich Aesthetics First** — Users should be wowed at first glance. Use vibrant gradients, glassmorphism, and dynamic animations.
2. **Gradient Text for Emphasis** — Use gradient text on 1-2 key words in each section heading for visual punch.
3. **Badge Before Headings** — Add a small pill/badge above section headings (e.g., "Features", "Pricing") for visual hierarchy.
4. **Interactive Demos** — Include live, interactive preview components in hero sections (typing animations, chat demos, code blocks).
5. **Hover Everything** — Cards, buttons, links, icons — all should have hover transitions (color, scale, shadow, border).
6. **Stats Row** — Include a horizontal stats row with large numbers + labels after hero sections.
7. **Social Proof** — Add trusted-by logos or user counts in muted style below the hero.

### Spacing System

```
Section padding: py-12 sm:py-20 (3rem → 5rem)
Content max-width: max-w-6xl mx-auto px-4 sm:px-6 lg:px-8
Card padding: p-6 sm:p-8
Card gap: gap-6 sm:gap-8
Section heading bottom margin: mb-10 sm:mb-16
```

### Responsive Breakpoints

```
sm: 640px   — Stack to 2-col, larger text
md: 768px   — 2-3 col grids, show nav links
lg: 1024px  — Full 3-col layouts, sidebar
xl: 1280px  — Max content width reached
```

### Dark Mode Pattern

```css
/* Light defaults with dark overrides */
:root {
  --bg: #F8FAFC;
  --text: #0F172A;
  --border: #E2E8F0;
}

.dark, [data-theme="dark"] {
  --bg: #0D0D1A;
  --text: #F8FAFC;
  --border: rgba(255, 255, 255, 0.1);
}
```

### Performance Best Practices

- Use `will-change: transform` sparingly on animated elements
- Prefer `transform` and `opacity` for animations (GPU-accelerated)
- Use `backdrop-filter: blur()` for glass effects (with fallback)
- Lazy-load images and heavy components
- Use `prefers-reduced-motion` media query for accessibility

---

## 9. Icon Recommendations

- **Lucide Icons** — Clean, consistent SVG icons (`https://cdn.jsdelivr.net/npm/lucide@latest`)
- **Heroicons** — Tailwind-compatible SVG icons (inline SVG approach used in templates)
- **Custom SVG** — For brand icons and social media

### Icon Sizing Convention

```
Small (inline):  w-4 h-4  (16px)
Medium (cards):  w-5 h-5  (20px)
Large (feature): w-6 h-6  (24px)
XL (hero):       w-8 h-8  (32px)

Icon containers: w-10 h-10 to w-16 h-16 rounded-xl
                 with bg-[var(--primary)]/10 and text-[var(--primary)]
```

---

## 10. Code Block Styling

```css
/* Terminal-style code blocks */
.code-block {
  background: #1E1E2E;
  border-radius: 0.75rem;
  overflow: hidden;
}

.code-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  background: #111827;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.875rem;
}

/* Traffic light dots */
.dots { display: flex; gap: 0.375rem; }
.dot-red { width: 12px; height: 12px; border-radius: 50%; background: #FF5F56; }
.dot-yellow { width: 12px; height: 12px; border-radius: 50%; background: #FFBD2E; }
.dot-green { width: 12px; height: 12px; border-radius: 50%; background: #27C93F; }

.code-body {
  padding: 1rem;
  font-family: 'SF Mono', 'Fira Code', monospace;
  font-size: 0.875rem;
  color: #D4D4D8;
  overflow-x: auto;
}
```

---

## Usage

When building a new web interface or improving an existing one, reference this skill to:

1. **Pick a color palette** from Section 2 that matches the project mood
2. **Select a font pairing** from Section 1
3. **Apply gradient and glow effects** from Section 3
4. **Use component patterns** from Section 4 for consistent UI elements
5. **Add micro-animations** from Section 5 for polish
6. **Follow layout patterns** from Section 6 for proven page structures
7. **Apply UX guidelines** from Section 8 for best practices
