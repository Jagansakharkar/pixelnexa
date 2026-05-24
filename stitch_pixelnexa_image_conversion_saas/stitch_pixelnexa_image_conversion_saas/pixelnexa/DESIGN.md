---
name: PixelNexa
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#ddb7ff'
  on-secondary: '#490080'
  secondary-container: '#6f00be'
  on-secondary-container: '#d6a9ff'
  tertiary: '#ffb783'
  on-tertiary: '#4f2500'
  tertiary-container: '#d97721'
  on-tertiary-container: '#452000'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6900b3'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#703700'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display:
    fontFamily: Geist
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  max-width: 1280px
---

## Brand & Style
The design system embodies a high-performance, developer-centric aesthetic tailored for creative professionals and engineers. It prioritizes a **Modern Minimalist** style with strong influences from **Glassmorphism**, creating a sense of depth and technical sophistication.

The UI should feel engineered rather than merely decorated. It evokes precision, speed, and premium quality. Key visual markers include:
- **Atmospheric Depth:** Large, blurred background gradients (blobs) that sit behind dark, semi-transparent surfaces.
- **Precision Detailing:** Ultra-thin borders (1px) and subtle inner glows that define element boundaries without adding visual bulk.
- **Motion-Driven UX:** Every interaction should feel fluid, utilizing eased transitions that mimic physical inertia.

## Colors
The palette is rooted in a "Dark-First" philosophy. The primary engine of the visual language is the **Deep Indigo to Electric Violet gradient**, used sparingly for high-impact actions and brand moments.

- **Primary & Secondary:** Used for active states, primary buttons, and progress indicators.
- **Cyan Accent:** Reserved for success states, highlights, and specialized technical data points.
- **Neutrals:** The background uses a true black (#000000) or deep charcoal (#0A0A0A) to ensure maximum contrast for typography.
- **Surface Tiers:** UI surfaces use varying degrees of transparency and saturation to establish hierarchy—higher elevation surfaces are slightly lighter and more translucent.

## Typography
Typography is the primary driver of the system's "engineered" feel. We utilize **Geist** for all headings and UI labels to provide a technical, monospaced-influenced clarity. **Inter** is used for body copy to ensure high legibility in dense data views.

- **Contrast:** Use high-contrast white (#FFFFFF) for primary headings and "Muted" gray (#A1A1AA) for secondary descriptions.
- **Tracking:** Headings use tight letter spacing to appear more "locked-in" and editorial.
- **Scale:** Large display type is used for marketing sections, while functional UI relies on a strict 14px/16px base scale.

## Layout & Spacing
The design system utilizes a **12-column fluid grid** for desktop and a **single-column stack** for mobile. 

- **The 4px Rule:** All spacing (padding, margins, gaps) must be multiples of 4px to maintain a rhythmic vertical flow.
- **Containerization:** Main content lives within a 1280px max-width container. 
- **Density:** The system favors generous whitespace in "Dashboard" views to reduce cognitive load, while using "Compact" spacing for sidebar controls and toolbars.

## Elevation & Depth
Elevation is not conveyed through traditional heavy drop shadows, but through **Tonal Layering** and **Backdrop Blurs**.

1.  **Level 0 (Floor):** Pure black background.
2.  **Level 1 (Card/Surface):** Deep charcoal (#121212) with a 1px `border-subtle`. 
3.  **Level 2 (Popovers/Modals):** Semi-transparent surfaces (80% opacity) with a `20px` backdrop blur and a thin, light-tinted top border to simulate a light source from above.
4.  **Floating Elements:** Use a subtle, large-radius ambient shadow (0, 20px, 40px, rgba(0,0,0,0.4)) to separate from the background.

## Shapes
The shape language is sophisticated and modern. 
- **Base Components:** Standard buttons and inputs use a **0.5rem (8px)** radius.
- **Feature Cards:** Use a **1.5rem (24px)** radius (`rounded-xl` or `rounded-2xl`) to create a friendlier, high-end consumer feel within the professional framework.
- **Upload Zones:** Utilize a dashed border with a 1px stroke and 4px dash-gap, signaling an interactive, drop-ready state.

## Components
### Buttons
- **Primary:** Gradient background (Indigo to Violet) with white text. On hover, the gradient shifts slightly in position or brightness.
- **Secondary:** Transparent background with a `border-subtle` and a subtle white inner-glow on hover.
- **Ghost:** No border or background until hover, where a slight 10% white overlay appears.

### Input Fields
- Dark backgrounds (#0A0A0A) with 1px borders. On focus, the border transitions to the primary Indigo color with a 2px outer glow (ring).

### Upload Zones
- Large containers with modern dashed borders. Background should use a subtle radial gradient that brightens towards the center when a file is dragged over.

### Progress & Sliders
- Use the Cyan accent for progress bars and slider tracks to provide high-visibility feedback against the dark background.

### Cards
- Interactive cards should have a "subtle lift" animation (translateY -4px) and a border-color transition from gray to Indigo on hover.