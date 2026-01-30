# GCRF Official Website Design Specification

> **Project**: 深圳国创睿峰科技有限公司 Official Website
> **Reference Template**: [LandingConcept - Creative Landing Page ReactJS](https://themeforest.net/item/landingconcept-creative-landing-page-reactjs-templates/57073407)
> **Framework**: Astro + TailwindCSS 4
> **Languages**: Chinese / English
> **Date**: 2025-01

---

## 1. Design System

### 1.1 Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#030014` | Page background, deepest layer |
| `--bg-secondary` | `#0a0a1a` | Section alternate background |
| `--bg-card` | `rgba(255,255,255,0.03)` | Card background (glassmorphism) |
| `--bg-card-hover` | `rgba(255,255,255,0.06)` | Card hover state |
| `--border-default` | `rgba(255,255,255,0.08)` | Card/divider border |
| `--border-hover` | `rgba(139,92,246,0.4)` | Hover border accent |
| `--text-primary` | `#FFFFFF` | Headings |
| `--text-secondary` | `#94A3B8` | Body text (slate-400) |
| `--text-muted` | `#64748B` | Captions, labels (slate-500) |
| `--accent-purple` | `#8B5CF6` | Primary accent (violet-500) |
| `--accent-blue` | `#3B82F6` | Secondary accent (blue-500) |
| `--accent-cyan` | `#06B6D4` | Tertiary accent (cyan-500) |
| `--accent-pink` | `#EC4899` | Highlight accent (pink-500) |
| `--gradient-primary` | `linear-gradient(135deg, #8B5CF6, #3B82F6)` | Buttons, icon backgrounds |
| `--gradient-hero` | `linear-gradient(135deg, #8B5CF6, #EC4899, #3B82F6)` | Hero title text gradient |
| `--gradient-glow` | `radial-gradient(circle, rgba(139,92,246,0.15), transparent 70%)` | Background glow effects |

### 1.2 Typography

| Element | Font | Weight | Size (Desktop) | Size (Mobile) | Color |
|---------|------|--------|-----------------|----------------|-------|
| H1 (Hero) | Inter / system-ui | 800 (ExtraBold) | 64px / 4rem | 36px / 2.25rem | Gradient text |
| H2 (Section) | Inter / system-ui | 700 (Bold) | 48px / 3rem | 30px / 1.875rem | `#FFFFFF` |
| H3 (Card) | Inter / system-ui | 600 (SemiBold) | 24px / 1.5rem | 20px / 1.25rem | `#FFFFFF` |
| Subtitle | Inter / system-ui | 500 (Medium) | 14px / 0.875rem | 12px / 0.75rem | `#8B5CF6` |
| Body | Inter / system-ui | 400 (Regular) | 16px / 1rem | 14px / 0.875rem | `#94A3B8` |
| Caption | Inter / system-ui | 500 (Medium) | 12px / 0.75rem | 12px / 0.75rem | `#64748B` |
| Nav Link | Inter / system-ui | 500 (Medium) | 14px / 0.875rem | 16px / 1rem | `#94A3B8` |

- **Letter Spacing**: Subtitles/labels: `0.1em` (tracking-widest), Body: normal
- **Line Height**: Headings: 1.2, Body: 1.75, Compact: 1.5
- **Text Transform**: Section subtitles: `uppercase`

### 1.3 Spacing System

| Token | Value | Usage |
|-------|-------|-------|
| Section Padding Y | `120px` (py-30) | Vertical spacing between sections |
| Section Padding X | `24px` (mobile) / `64px` (desktop) | Horizontal page padding |
| Container Max Width | `1280px` (max-w-7xl) | Content container |
| Card Padding | `32px` (p-8) | Internal card padding |
| Card Gap | `24px` (gap-6) desktop `32px` (gap-8) large | Grid gaps |
| Section Header MB | `64px` (mb-16) | Below section header |
| Element Gap | `16px` (gap-4) | Between small elements |

### 1.4 Border Radius

| Element | Radius |
|---------|--------|
| Cards | `24px` (rounded-3xl) |
| Buttons | `12px` (rounded-xl) |
| Icon containers | `16px` (rounded-2xl) |
| Tags/Badges | `9999px` (rounded-full) |
| Input fields | `12px` (rounded-xl) |

### 1.5 Shadows & Effects

```css
/* Card glow on hover */
box-shadow: 0 0 40px rgba(139, 92, 246, 0.15),
            0 0 80px rgba(139, 92, 246, 0.05);

/* Button glow */
box-shadow: 0 0 20px rgba(139, 92, 246, 0.4);

/* Glassmorphism card */
background: rgba(255, 255, 255, 0.03);
backdrop-filter: blur(12px);
border: 1px solid rgba(255, 255, 255, 0.08);

/* Background glow blob */
filter: blur(120px);
background: radial-gradient(circle, rgba(139,92,246,0.2), transparent);
```

---

## 2. Components

### 2.1 Navigation Bar

- **Position**: Fixed top, full width, `z-50`
- **Height**: `80px`
- **Background**: Transparent on top; on scroll: `rgba(3,0,20,0.8)` + `backdrop-blur(20px)` + bottom border `rgba(255,255,255,0.05)`
- **Logo**: Left-aligned, gradient text (`--gradient-primary`), font-weight 700, 20px
- **Nav Items**: Center or right-aligned, `14px`, `font-weight 500`, color `#94A3B8`
- **Active State**: Color `#FFFFFF`, underline with `2px` gradient bar (`--gradient-primary`)
- **Hover State**: Color `#FFFFFF`, transition `300ms`
- **Language Switch**: Outlined button, `border-radius: 8px`, border `rgba(255,255,255,0.15)`
- **Mobile Menu**: Full-screen overlay, dark backdrop, slide-in from right, items stacked vertically with `16px` gap

### 2.2 Hero Section

- **Height**: `100vh` (full viewport)
- **Layout**: Center-aligned content, vertically and horizontally centered
- **Background Effects**:
  - Base: `--bg-primary`
  - Glow blobs: 2-3 large radial gradients (purple, blue, pink), `filter: blur(120px)`, positioned absolute, animated slow drift
  - Grid/dot pattern overlay: `opacity: 0.03`
  - Optional: CSS particle animation (floating dots)
- **Content Stack** (centered):
  1. **Badge/Tag**: Rounded-full pill, `bg-purple-500/10`, `border border-purple-500/30`, `text-purple-400`, `12px`, uppercase tracking-wider. Text: company subtitle
  2. **Title**: `64px`, `font-weight 800`, gradient text (`--gradient-hero`), `max-width: 800px`
  3. **Description**: `18px`, `color: #94A3B8`, `max-width: 600px`, `line-height: 1.75`
  4. **CTA Buttons**: Two buttons side by side, `16px` gap
     - Primary: Gradient background (`--gradient-primary`), white text, `14px font-weight 600`, `px-8 py-3.5`, rounded-xl, hover glow
     - Secondary: Transparent, border `rgba(255,255,255,0.15)`, white text, hover border brightens
  5. **Stats Row** (optional): 3-4 inline stats below CTAs, `48px` value, `14px` label, separated by vertical dividers

### 2.3 Page Hero (Sub-pages)

- **Height**: `50vh` min, `padding-top: 120px` (account for navbar)
- **Layout**: Center-aligned
- **Background**: Same glow blobs as main hero, slightly dimmer
- **Content**:
  1. Subtitle badge (same as hero badge)
  2. Page title: `48px`, bold, white
  3. Description: `16px`, `#94A3B8`, `max-width: 600px`
  4. Optional breadcrumb below

### 2.4 Section Header

- **Layout**: Center-aligned, `max-width: 700px`, `margin-bottom: 64px`
- **Structure**:
  1. **Subtitle**: `12px`, uppercase, `letter-spacing: 0.1em`, color `#8B5CF6`, `margin-bottom: 12px`
  2. **Title**: `48px`, `font-weight 700`, color `#FFFFFF`
  3. **Description** (optional): `16px`, color `#94A3B8`, `margin-top: 16px`, `line-height: 1.75`
  4. **Divider** (optional): `40px` wide, `3px` height, gradient (`--gradient-primary`), centered, `margin-top: 24px`

### 2.5 Feature/Service Card

- **Background**: `rgba(255,255,255,0.03)` (glassmorphism)
- **Border**: `1px solid rgba(255,255,255,0.08)`
- **Border Radius**: `24px`
- **Padding**: `32px`
- **Hover**:
  - Border: `rgba(139,92,246,0.4)`
  - Background: `rgba(255,255,255,0.06)`
  - Box-shadow: `0 0 40px rgba(139,92,246,0.1)`
  - Transform: `translateY(-4px)`
  - Transition: `all 400ms cubic-bezier(0.4, 0, 0.2, 1)`
- **Content Structure**:
  1. **Icon Container**: `56px x 56px`, `border-radius: 16px`, gradient background (`--gradient-primary`), white icon `24px`
  2. **Title**: `20px`, `font-weight 600`, `#FFFFFF`, `margin-top: 20px`
  3. **Description**: `14px`, `#94A3B8`, `margin-top: 8px`, `line-height: 1.7`
- **Grid**: 2/3/4 columns responsive (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`)

### 2.6 Case/Project Card

- **Aspect Ratio**: `16:10` or auto
- **Background**: `rgba(255,255,255,0.03)`
- **Border**: `1px solid rgba(255,255,255,0.08)`
- **Border Radius**: `24px`
- **Structure**:
  1. **Image Area**: Top, `aspect-ratio: 16/10`, gradient placeholder (`linear-gradient(135deg, #1a1a2e, #16213e)`), rounded top corners
  2. **Content Area**: `padding: 24px`
     - **Tag**: `display: inline-block`, `bg-purple-500/10`, `text-purple-400`, `12px`, `px-3 py-1`, `rounded-full`
     - **Title**: `18px`, `font-weight 600`, `#FFFFFF`, `margin-top: 12px`
     - **Description**: `14px`, `#94A3B8`, `margin-top: 8px`
- **Hover**: Same as Feature Card hover effects
- **Grid**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`, gap `24px`

### 2.7 Stats/Data Card

- **Layout**: Horizontal row, `grid-cols-2 md:grid-cols-4`
- **Each Item**:
  - **Value**: `48px`, `font-weight 800`, gradient text (`--gradient-primary`)
  - **Label**: `14px`, `#64748B`, `margin-top: 4px`
  - **Divider**: Right border `rgba(255,255,255,0.08)` between items (except last)
- **Background**: Optional subtle card background or transparent

### 2.8 Timeline

- **Desktop**: Horizontal, items connected by gradient line
- **Mobile**: Vertical, left-aligned with connecting line
- **Node**: `16px` circle, gradient fill, `border: 3px solid #030014`
- **Year**: `16px`, `font-weight 700`, `#8B5CF6`
- **Event**: `14px`, `#94A3B8`
- **Connecting Line**: `2px`, gradient (`--gradient-primary`), `opacity: 0.3`

### 2.9 Contact Form

- **Layout**: 2-column on desktop (info left, form right), stacked on mobile
- **Input Fields**:
  - Background: `rgba(255,255,255,0.03)`
  - Border: `1px solid rgba(255,255,255,0.1)`
  - Border Radius: `12px`
  - Padding: `12px 16px`
  - Font: `14px`, `#FFFFFF`
  - Placeholder: `#64748B`
  - Focus: border `#8B5CF6`, `box-shadow: 0 0 0 3px rgba(139,92,246,0.1)`
- **Submit Button**: Same as Primary CTA button style
- **Textarea**: `min-height: 120px`

### 2.10 Buttons

| Type | Background | Border | Text | Hover |
|------|-----------|--------|------|-------|
| Primary | `gradient(135deg, #8B5CF6, #3B82F6)` | none | `#FFFFFF, 14px, 600` | glow + slight scale(1.02) |
| Secondary | transparent | `1px solid rgba(255,255,255,0.15)` | `#FFFFFF, 14px, 500` | border brightens, bg `rgba(255,255,255,0.05)` |
| Ghost | transparent | none | `#8B5CF6, 14px, 500` | underline or bg `rgba(139,92,246,0.1)` |
| Icon Button | `rgba(255,255,255,0.05)` | `1px solid rgba(255,255,255,0.1)` | icon only | border glow |

- **Size**: `px-8 py-3.5` (default), `px-6 py-2.5` (small)
- **Border Radius**: `12px`
- **Transition**: `all 300ms ease`

### 2.11 Footer

- **Background**: `#030014`, border-top `rgba(255,255,255,0.05)`
- **Padding**: `48px 0`
- **Layout**: Center-aligned
  1. Company name: gradient text, `20px`, bold
  2. Copyright: `14px`, `#64748B`
  3. ICP (optional): `12px`, `#475569`
  4. Back-to-top button: `48px` circle, glassmorphism, gradient border on hover

---

## 3. Page Layouts

### 3.1 Home Page `/` (`/en`)

```
┌─────────────────────────────────────────────┐
│  NAVBAR (fixed)                              │
├─────────────────────────────────────────────┤
│                                              │
│  HERO SECTION (100vh)                        │
│  - Glow blobs background                    │
│  - Badge: "深圳国创睿峰科技有限公司"          │
│  - Title: "数字视觉全场景专家"               │
│  - Description                               │
│  - [联系我们] [了解更多]                      │
│                                              │
├─────────────────────────────────────────────┤
│                                              │
│  BUSINESS OVERVIEW                           │
│  - Section header: "核心业务"                │
│  - 2x2 grid of business cards               │
│    ┌──────────┐ ┌──────────┐                │
│    │ 数字展馆  │ │ 数字教育  │                │
│    └──────────┘ └──────────┘                │
│    ┌──────────┐ ┌──────────┐                │
│    │ 数字平台  │ │ AI应用   │                │
│    └──────────┘ └──────────┘                │
│                                              │
├─────────────────────────────────────────────┤
│                                              │
│  FEATURED CASES                              │
│  - Section header: "精选案例"                │
│  - 4-column case card grid                   │
│                                              │
├─────────────────────────────────────────────┤
│  FOOTER                                      │
└─────────────────────────────────────────────┘
```

### 3.2 Digital Exhibition Hall `/digital-hall`

```
┌─────────────────────────────────────────────┐
│  NAVBAR                                      │
├─────────────────────────────────────────────┤
│  PAGE HERO (50vh)                            │
│  "数字展馆" / "DIGITAL EXHIBITION HALL"      │
├─────────────────────────────────────────────┤
│  FULL-SCENARIO SERVICE                       │
│  - Service chain: 5-step horizontal flow     │
│    [策划] → [内容] → [集成] → [呈现] → [运维] │
│  - Scene types: 3x2 grid                     │
├─────────────────────────────────────────────┤
│  ASSET MANAGEMENT                            │
│  - FeatureSection: 2x2 grid                  │
├─────────────────────────────────────────────┤
│  DIGITAL VISION PRODUCTION                   │
│  - 2x2 card grid                             │
├─────────────────────────────────────────────┤
│  CASES                                       │
│  - CaseGrid: 4-column                        │
├─────────────────────────────────────────────┤
│  FOOTER                                      │
└─────────────────────────────────────────────┘
```

### 3.3 Digital Education `/education`

```
┌─────────────────────────────────────────────┐
│  NAVBAR                                      │
├─────────────────────────────────────────────┤
│  PAGE HERO (50vh)                            │
│  "数字化教育" / "DIGITAL EDUCATION"           │
├─────────────────────────────────────────────┤
│  AR/VR BOOKS                                 │
│  - Left: text + feature badges               │
│  - Right: placeholder image                  │
├─────────────────────────────────────────────┤
│  K12 PLATFORM                                │
│  - Reversed: image left, text right          │
├─────────────────────────────────────────────┤
│  VR CLASSROOM                                │
│  - Left: text + feature badges               │
├─────────────────────────────────────────────┤
│  STATS                                       │
│  - 5 stat items in row                       │
├─────────────────────────────────────────────┤
│  CASES                                       │
├─────────────────────────────────────────────┤
│  FOOTER                                      │
└─────────────────────────────────────────────┘
```

### 3.4 Digital Platform `/platform`

```
┌─────────────────────────────────────────────┐
│  NAVBAR                                      │
├─────────────────────────────────────────────┤
│  PAGE HERO (50vh)                            │
├─────────────────────────────────────────────┤
│  IoT PLATFORM                                │
│  - FeatureSection: 2x2 grid                  │
├─────────────────────────────────────────────┤
│  MEDIA PLATFORM                              │
│  - FeatureSection: 2x2 grid                  │
├─────────────────────────────────────────────┤
│  MUSEUM PLATFORM                             │
│  - Capabilities: 2x2 grid                    │
│  - Specs: 4-column inline metrics            │
├─────────────────────────────────────────────┤
│  CASES                                       │
├─────────────────────────────────────────────┤
│  FOOTER                                      │
└─────────────────────────────────────────────┘
```

### 3.5 AI Applications `/ai`

```
┌─────────────────────────────────────────────┐
│  NAVBAR                                      │
├─────────────────────────────────────────────┤
│  PAGE HERO (50vh)                            │
├─────────────────────────────────────────────┤
│  DIGITAL HUMAN                               │
│  - FeatureSection: 2x2 grid                  │
├─────────────────────────────────────────────┤
│  AI CONTENT PLATFORM                         │
│  - FeatureSection: 2x2 grid                  │
├─────────────────────────────────────────────┤
│  AI SMART TERMINAL                           │
│  - 3 large product cards (1x3 grid)          │
│  - Each: gradient top border + glow          │
├─────────────────────────────────────────────┤
│  CASES                                       │
├─────────────────────────────────────────────┤
│  FOOTER                                      │
└─────────────────────────────────────────────┘
```

### 3.6 About Us `/about`

```
┌─────────────────────────────────────────────┐
│  NAVBAR                                      │
├─────────────────────────────────────────────┤
│  PAGE HERO (50vh)                            │
├─────────────────────────────────────────────┤
│  COMPANY INTRO                               │
│  - Description paragraph                     │
│  - 2x2 stats grid                            │
├─────────────────────────────────────────────┤
│  TIMELINE                                    │
│  - Horizontal on desktop                     │
│  - Vertical on mobile                        │
├─────────────────────────────────────────────┤
│  PARTNERS                                    │
│  - Logo grid placeholder                     │
├─────────────────────────────────────────────┤
│  CONTACT                                     │
│  - Left: addresses + phone + website         │
│  - Right: contact form                       │
├─────────────────────────────────────────────┤
│  FOOTER                                      │
└─────────────────────────────────────────────┘
```

---

## 4. Animation & Interaction

### 4.1 Scroll Reveal

- **Trigger**: IntersectionObserver, threshold `0.1`
- **Initial State**: `opacity: 0; transform: translateY(40px)`
- **Animate To**: `opacity: 1; transform: translateY(0)`
- **Duration**: `800ms`
- **Easing**: `cubic-bezier(0.4, 0, 0.2, 1)`
- **Stagger**: Cards stagger by `100ms` per item

### 4.2 Hover Transitions

- **Cards**: `transform: translateY(-4px)`, border glow, shadow expand. Duration `400ms`
- **Buttons**: Glow intensify, slight scale `1.02`. Duration `300ms`
- **Links**: Color transition `300ms`, underline slide-in
- **Icons**: Scale `1.1`, duration `300ms`

### 4.3 Background Animations

- **Glow Blobs**: Slow drift animation, `20-30s` cycle, `ease-in-out`, alternate direction
- **Grid Pattern**: Static, `opacity: 0.03`
- **Particles** (Hero only): CSS floating dots, `15-25s` cycle, random paths

### 4.4 Navigation

- **Scroll Effect**: Transparent → blur backdrop on scroll `> 20px`
- **Mobile Menu**: Slide from right, `300ms ease`, body scroll lock
- **Active Page**: Gradient underline indicator, `2px` height

---

## 5. Responsive Breakpoints

| Breakpoint | Width | Grid Cols | Font Scale |
|-----------|-------|-----------|------------|
| Mobile | `< 640px` | 1 | 0.875x |
| Tablet | `640px - 1024px` | 2 | 0.9375x |
| Desktop | `1024px - 1280px` | 3-4 | 1x |
| Large | `> 1280px` | 4 | 1x |

### Key Responsive Behaviors

- **Navigation**: Hamburger menu below `768px`
- **Hero Title**: `64px` → `36px` on mobile
- **Section Padding**: `120px` → `80px` on mobile
- **Card Grid**: Collapses to single column on mobile
- **Service Chain**: Horizontal → Vertical on mobile
- **Timeline**: Horizontal → Vertical on mobile
- **Contact**: 2-column → stacked on mobile

---

## 6. Accessibility

- Minimum contrast ratio: `4.5:1` for body text, `3:1` for large text
- All interactive elements have `:focus-visible` outlines (`2px solid #8B5CF6, offset 2px`)
- `aria-label` on icon-only buttons
- Semantic HTML: `<nav>`, `<main>`, `<section>`, `<footer>`
- `prefers-reduced-motion`: Disable animations, instant transitions
- Images: Always provide `alt` text

---

## 7. Asset List

| Asset | Format | Usage |
|-------|--------|-------|
| Company Logo | SVG | Navbar, Footer |
| Business Icons (x4) | SVG / Inline SVG | Home business cards |
| Feature Icons (per section) | Inline SVG | Feature cards |
| Case Thumbnails | JPG/WebP 800x500 | Case cards (placeholder: CSS gradient) |
| Partner Logos | SVG/PNG | About page |
| Hero Background | CSS-only | Gradient blobs + patterns |
| OG Image | PNG 1200x630 | Social sharing meta |

---

## 8. Technical Notes

- **Framework**: Astro 5.x (static output, zero JS runtime except scroll/menu scripts)
- **CSS**: TailwindCSS 4 via `@tailwindcss/vite`
- **i18n**: JSON-based, `/` for Chinese, `/en/` for English
- **Build Output**: Static HTML to `dist/`, deployable on any CDN/static host
- **Performance Target**: Lighthouse 95+ on all metrics
- **Font Loading**: System font stack (`system-ui, -apple-system, sans-serif`), no external font files
