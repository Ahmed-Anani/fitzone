---
name: Kinetic Obsidian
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
  on-surface-variant: '#c4c9ac'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9379'
  outline-variant: '#444933'
  surface-tint: '#abd600'
  primary: '#ffffff'
  on-primary: '#283500'
  primary-container: '#c3f400'
  on-primary-container: '#556d00'
  inverse-primary: '#506600'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#ffffff'
  on-tertiary: '#303030'
  tertiary-container: '#e4e2e1'
  on-tertiary-container: '#656464'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c3f400'
  primary-fixed-dim: '#abd600'
  on-primary-fixed: '#161e00'
  on-primary-fixed-variant: '#3c4d00'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e4e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#474746'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-xl:
    fontFamily: Lexend
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Lexend
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Lexend
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

This design system embodies the "Elite Performance" aesthetic, drawing inspiration from high-end private training facilities and luxury automotive interfaces. The brand personality is disciplined, energetic, and premium. It targets a sophisticated athletic demographic that values technical precision and minimalism.

The design style is a hybrid of **Minimalism** and **SaaS-style sleekness**. It utilizes a "Dark Mode First" philosophy to reduce visual fatigue and highlight the vibrancy of the primary accent. The interface should feel like a piece of high-performance hardware—functional, sturdy, and expensive. Visual interest is generated through the tension between deep obsidian surfaces and surgical strikes of neon color.

## Colors

The palette is anchored by **Deep Black (#0a0a0a)** to provide a bottomless sense of depth, serving as the primary canvas. **Vibrant Neon Green (#ccff00)** acts as the "Kinetic" accent, reserved strictly for primary actions, progress indicators, and critical brand moments to ensure maximum visual impact.

Secondary and Tertiary grays are used to define surface hierarchy and containment. All interactive states for the primary color should utilize a slight brightness shift or a glow effect rather than a hue change. Borders should remain low-contrast, using the `border_subtle` value to maintain a seamless, sleek appearance.

## Typography

This design system utilizes **Lexend** for headings to leverage its athletic, ultra-readable, and geometric structure. Headings should be styled with tight letter-spacing to feel impactful and "locked-in." 

**Inter** is used for body text and labels to provide a technical, neutral balance to the expressive headlines. Uppercase styling is encouraged for labels and small navigational elements to reinforce the professional, gym-signage aesthetic. Use high contrast in weight—pairing extra-bold headlines with regular-weight body text—to create clear information architecture.

## Layout & Spacing

The design system employs a **Fixed Grid** model for desktop (12 columns) and a fluid model for mobile. A strict 8px/4px spatial rhythm ensures a mathematical precision consistent with high-end SaaS platforms. 

Large-scale layouts should prioritize generous "breathing room" (the `xl` spacing unit) between major sections to maintain a minimal, luxury feel. Elements should be aligned to a central container with a maximum width of 1280px to prevent excessive line lengths and maintain focus on high-quality performance imagery.

## Elevation & Depth

Depth is achieved through **Tonal Layering** and **Ambient Shadows**. Instead of traditional shadows, surfaces are elevated by moving from the base #0a0a0a to #1a1a1a. 

To create the requested "SaaS-style" sleekness, use ultra-diffused shadows on cards (0px 20px 40px rgba(0,0,0,0.4)). Interactive elements should feature a **1px subtle border** using the `border_subtle` color to define the edge against the dark background. For primary buttons, a soft, low-opacity outer glow using a transparent version of the Neon Green can be used to simulate a digital "emit" effect.

## Shapes

The shape language is **Soft (0.25rem)**, leaning toward a more architectural and technical look. This avoids the "playfulness" of highly rounded corners while remaining more modern than sharp, brutalist edges. Larger containers like cards and modal overlays should use a 0.5rem (rounded-lg) radius to feel substantial and refined.

## Components

### Buttons
Primary buttons use the Neon Green background with black text for maximum legibility. Secondary buttons are "Ghost" style: 1px subtle borders with white or neon green text. All buttons feature a 300ms transition on hover, typically a slight increase in brightness.

### Cards
Cards use a #1a1a1a background with a 1px border (#2e2e2e). Padding should be generous (`md` or 1.5rem). Use high-quality fitness photography within cards, applying a subtle dark overlay to ensure text legibility.

### Input Fields
Inputs are dark-filled (#141414) with a subtle bottom border or a full-frame border that glows Neon Green on focus. Typography within inputs should be Inter 16px to prevent zoom on mobile devices.

### Chips & Badges
Small, high-contrast pills. For active "Live" or "Pro" status, use the Neon Green with 10% opacity background and solid text.

### Progress Indicators
Thin, surgical lines. The track should be the tertiary gray, with the progress fill being the solid Neon Green. This is a key "FitZone" element, representing movement and completion.

### Additional Components
- **Data Visualizations:** Line charts should use a neon stroke with a subtle gradient fill underneath.
- **Metric Tiles:** Large Lexend numbers paired with small Inter uppercase labels for workout stats (e.g., Heart Rate, Calories).