---
name: LifeOS Cyber-Corporate
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#474554'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#787585'
  outline-variant: '#c8c4d6'
  surface-tint: '#5b52ab'
  primary: '#160066'
  on-primary: '#ffffff'
  primary-container: '#2c207a'
  on-primary-container: '#968dea'
  inverse-primary: '#c6bfff'
  secondary: '#00677f'
  on-secondary: '#ffffff'
  secondary-container: '#97e2fd'
  on-secondary-container: '#00667e'
  tertiary: '#06006c'
  on-tertiary: '#ffffff'
  tertiary-container: '#21227f'
  on-tertiary-container: '#8c8fef'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e4dfff'
  primary-fixed-dim: '#c6bfff'
  on-primary-fixed: '#160066'
  on-primary-fixed-variant: '#433a91'
  secondary-fixed: '#b6eaff'
  secondary-fixed-dim: '#86d1ec'
  on-secondary-fixed: '#001f28'
  on-secondary-fixed-variant: '#004e60'
  tertiary-fixed: '#e1e0ff'
  tertiary-fixed-dim: '#c0c1ff'
  on-tertiary-fixed: '#06006c'
  on-tertiary-fixed-variant: '#393b96'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
  ai-purple: '#9489ff'
  surface-glass: rgba(255, 255, 255, 0.7)
  ai-glow-tint: rgba(148, 137, 255, 0.3)
  success-trend: '#00677f'
  error-alert: '#ba1a1a'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  gutter: 16px
  container-margin: 24px
  section-gap: 40px
---

## Brand & Style
The brand personality is "Intelligence as a Service." It targets high-net-worth, tech-savvy individuals who value both traditional financial security and cutting-edge AI integration. 

The design style is **Glassmorphism mixed with Corporate Modern**. It uses the structural reliability of a traditional banking app (clean grids, high-quality typography) but overlays a "digital consciousness" layer using frosted glass cards, subtle AI-inspired glows, and vibrant gradients. The emotional response should be one of calm control, high-tech sophistication, and proactive financial health.

## Colors
The palette is rooted in deep "Midnight Blue" and "Corporate Teal" to establish trust. 

- **Primary & Secondary:** Used for high-level branding, active navigation states, and primary wealth indicators.
- **AI Accents:** The "Cyber Purple" (#9489ff) is reserved strictly for AI-driven features, insights, and active-state glows.
- **Functional Colors:** Success is indicated by the secondary teal, while errors and urgent alerts use a high-visibility crimson.
- **Surface Strategy:** Backgrounds are a very cool grey (#f7f9fb). Interaction surfaces use varying shades of container-fills or translucent glass effects to indicate hierarchy.

## Typography
The system uses **Inter** exclusively to maintain a utilitarian, Swiss-style clarity. 

- **Hierarchy:** Display sizes are aggressive and bold to emphasize total wealth. 
- **AI Voice:** Labels and caps-weighting are used for metadata and status indicators (e.g., "AI ACTIVE").
- **Contrast:** Large font sizes use tight letter-spacing (-0.01em to -0.02em) to maintain a premium "magazine" feel, while body copy remains neutral for maximum legibility.

## Layout & Spacing
The layout uses a **Fluid Grid** with fixed side margins.

- **Desktop:** Features a fixed 320px left navigation drawer. The main content area is centered with a max-width of 1280px and 24px horizontal margins.
- **Mobile:** Shifts to a top app bar and a bottom navigation bar. Margins shrink to 16px.
- **Grid Strategy:** Content is organized into sections separated by a 40px vertical gap. Within sections, cards follow a 1-to-3 column grid on desktop, reflowing to a single column or horizontal carousel on mobile.
- **Horizontal Carousels:** Used for "AI Insights" on mobile to preserve vertical space and allow for quick scanning.

## Elevation & Depth
Depth is conveyed through a mix of **Tonal Layers** and **Glassmorphism**.

- **Background:** Base level is solid #f7f9fb.
- **Standard Cards:** Use low-contrast outlines (1px solid border-outline-variant/30) and very soft ambient shadows (5% opacity).
- **Proactive (AI) Cards:** Utilize a 20px backdrop blur with a semi-transparent white fill (70% opacity). They feature an "AI Glow" (inset shadow) in light purple to indicate they are generated/active.
- **Navigation:** The mobile bottom bar and desktop header use high-blur (xl) backdrops to maintain context while ensuring legibility over scrolled content.

## Shapes
The shape language is consistently **Rounded**, reflecting a modern and friendly banking experience.

- **Cards:** Use a 0.75rem (xl) or 1rem (2xl) radius.
- **Buttons & Navigation Items:** Use a 0.75rem radius for a comfortable tap target.
- **Status Chips & Profile Avatars:** Use "Full" rounding (pill-shaped) to distinguish them from structural elements.
- **Borders:** Thin (1px) and low-opacity (20-30%) borders are used to define shapes without creating visual clutter.

## Components
- **Buttons:** 
    - *Primary:* Solid deep blue with white text. 
    - *Secondary:* Light grey background with primary color text and subtle borders. 
    - *AI Action:* Features a gradient background (Primary to Secondary) or a distinct purple glow.
- **Cards:**
    - *Default:* White background, subtle border.
    - *Insight:* Glassmorphic background, left-side color-coded accent bar (Red for alerts, Purple for insights).
- **Navigation:**
    - *Active State:* Uses `primary-container` fill with high-contrast text.
    - *Hover State:* Gentle background shift to `surface-container-highest`.
- **Transactions:** High-density list items with 8px internal spacing, using icons in light grey containers for category identification.
- **AI Indicators:** Small pill-shaped chips with "AI Active" text, always using the Cyber Purple tint.