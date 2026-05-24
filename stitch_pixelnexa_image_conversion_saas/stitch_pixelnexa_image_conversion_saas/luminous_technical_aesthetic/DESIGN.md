---
name: Luminous Technical Aesthetic
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#464554'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#767586'
  outline-variant: '#c7c4d7'
  surface-tint: '#494bd6'
  primary: '#4648d4'
  on-primary: '#ffffff'
  primary-container: '#6063ee'
  on-primary-container: '#fffbff'
  inverse-primary: '#c0c1ff'
  secondary: '#516072'
  on-secondary: '#ffffff'
  secondary-container: '#d2e1f7'
  on-secondary-container: '#556477'
  tertiary: '#006c49'
  on-tertiary: '#ffffff'
  tertiary-container: '#00885d'
  on-tertiary-container: '#000703'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#d4e4fa'
  secondary-fixed-dim: '#b9c8de'
  on-secondary-fixed: '#0d1c2d'
  on-secondary-fixed-variant: '#39485a'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 40px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

This design system embodies a high-performance, technical aesthetic optimized for clarity and speed. It balances a **Modern Corporate** foundation with **Glassmorphism** accents to create a sense of depth and precision. The target audience includes developers, data analysts, and tech-forward professionals who require a workspace that feels both powerful and breathable.

The UI should evoke a feeling of "organized intelligence." By utilizing expansive white space, sharp Geist typography, and vibrant indigo focal points, the interface remains functional without feeling sterile. The transition from dark to light mode focuses on "elevation through light," where depth is suggested by subtle shifts in surface luminance rather than heavy shadows.

## Colors

The palette is anchored by a vibrant **Indigo Primary (#6366F1)**, used strategically for call-to-actions, active states, and primary brand markers. 

*   **Surfaces:** The base layer uses `#FFFFFF` for primary content areas and `#F9FAFB` for background layouts to provide soft contrast.
*   **Typography:** Primary text is set in a deep Slate-900 (`#0F172A`) to ensure maximum legibility and high contrast against the light background.
*   **Accents:** A secondary Slate-400 is used for non-critical icons and decorative elements, while a Tertiary Emerald is reserved for success states.
*   **Borders:** All borders use a low-opacity Slate-200 (`#E2E8F0`) to maintain structure without cluttering the visual field.

## Typography

The design system exclusively utilizes **Geist**, a typeface engineered for developers and designers. Its precise terminal cuts and monospaced-influenced tracking make it exceptionally readable in technical contexts.

*   **Headlines:** Utilize a tighter letter-spacing and heavier weights to create a strong visual anchor.
*   **Body Text:** Standardized at 16px for optimal long-form reading, using a neutral line height of 1.5x.
*   **Labels:** Small labels and captions use a slightly increased font weight (500-600) to maintain visibility at smaller scales.

## Layout & Spacing

The system follows a **Fluid Grid** philosophy with fixed maximum widths for readability. The layout relies on an 8px base unit, ensuring all components and spacing values are multiples of this rhythm.

*   **Desktop:** A 12-column grid with 24px gutters and wide 48px margins. Content is often contained within a 1280px max-width wrapper.
*   **Mobile:** A 4-column grid with 16px margins.
*   **Reflow:** Complex data views should transition from multi-column layouts to stacked cards on mobile, prioritizing vertical scrolling.

## Elevation & Depth

Depth in this system is achieved through a combination of **Tonal Layers** and **Ambient Shadows**.

*   **Surfaces:** Elements "lift" off the page using white backgrounds against the `#F9FAFB` base. 
*   **Shadows:** Shadows are highly diffused and tinted with the primary indigo color at very low opacity (e.g., `rgba(99, 102, 241, 0.05)`). This creates a "glow" effect rather than a traditional dark shadow.
*   **Glassmorphism:** Navigation bars and modal overlays use a backdrop blur of 12px and a semi-transparent white fill (`rgba(255, 255, 255, 0.7)`). A 1px translucent border is required to define the edges of glass elements.

## Shapes

The shape language is defined by **Rounded (0.5rem)** corners. This creates a friendly yet professional silhouette that feels more accessible than sharp geometric shapes but more structured than pill-shaped designs.

*   **Standard Components:** Buttons, inputs, and small cards use 0.5rem (8px).
*   **Large Containers:** Main content cards and modals use 1rem (16px) to emphasize their role as primary containers.
*   **Micro-elements:** Checkboxes and small tags use 0.25rem (4px) to maintain visual balance at scale.

## Components

*   **Buttons:** Primary buttons feature a solid Indigo fill with white text. Secondary buttons use a subtle Slate-100 background or a ghost-style outline with Indigo text. All buttons have a subtle 1px inner highlight on the top edge to simulate physical presence.
*   **Inputs:** Fields are defined by a 1px border in Slate-200. On focus, the border transitions to Indigo with a 3px soft outer glow (the primary color at 15% opacity).
*   **Cards:** Elevated cards use a white background, a 1px Slate-100 border, and a Level 1 ambient shadow. They should feel "light" and integrated into the page.
*   **Chips/Tags:** Use a desaturated Indigo background (`rgba(99, 102, 241, 0.1)`) with Indigo text for high-contrast secondary information.
*   **Lists:** List items are separated by thin Slate-100 dividers. Hover states should use a very faint Slate-50 background tint to indicate interactivity without visual noise.
*   **Navigation:** Top navigation should always implement the backdrop-blur glass effect to allow content to peek through during scroll, maintaining a sense of place.