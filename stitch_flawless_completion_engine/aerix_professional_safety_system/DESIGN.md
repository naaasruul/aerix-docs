---
name: AERIX Professional Safety System
colors:
  surface: '#ebfdfc'
  surface-dim: '#ccdedd'
  surface-bright: '#ebfdfc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#e5f7f6'
  surface-container: '#dff1f1'
  surface-container-high: '#daeceb'
  surface-container-highest: '#d4e6e5'
  on-surface: '#0e1e1e'
  on-surface-variant: '#5c403d'
  inverse-surface: '#233333'
  inverse-on-surface: '#e2f4f4'
  outline: '#906f6c'
  outline-variant: '#e5bdba'
  surface-tint: '#bd0e1e'
  primary: '#ac0017'
  on-primary: '#ffffff'
  primary-container: '#d2232a'
  on-primary-container: '#ffebe8'
  inverse-primary: '#ffb3ad'
  secondary: '#865300'
  on-secondary: '#ffffff'
  secondary-container: '#fda628'
  on-secondary-container: '#694000'
  tertiary: '#005a80'
  on-tertiary: '#ffffff'
  tertiary-container: '#0074a3'
  on-tertiary-container: '#e2f1ff'
  error: '#D2232A'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb3ad'
  on-primary-fixed: '#410003'
  on-primary-fixed-variant: '#930012'
  secondary-fixed: '#ffddb9'
  secondary-fixed-dim: '#ffb962'
  on-secondary-fixed: '#2b1700'
  on-secondary-fixed-variant: '#663e00'
  tertiary-fixed: '#c7e7ff'
  tertiary-fixed-dim: '#85cfff'
  on-tertiary-fixed: '#001e2e'
  on-tertiary-fixed-variant: '#004c6c'
  background: '#ebfdfc'
  on-background: '#0e1e1e'
  surface-variant: '#d4e6e5'
  surface-base: '#FFFFFF'
  surface-subtle: '#F4F7F7'
  surface-dark: '#0F1F1F'
  success: '#1B8043'
  warning: '#FFA729'
  info: '#1E6B9E'
  border-subtle: '#E2E8E8'
typography:
  headline-lg:
    fontFamily: IBM Plex Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: IBM Plex Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: IBM Plex Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  headline-sm:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: IBM Plex Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-md:
    fontFamily: IBM Plex Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: IBM Plex Sans
    fontSize: 10px
    fontWeight: '600'
    lineHeight: 12px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  container-margin: 16px
  gutter: 12px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
  touch-target-min: 44px
---

## Brand & Style

The design system is engineered for a high-stakes safety and emergency response environment. The visual language conveys **trust, competence, and calm**—mirroring the professional reliability required by HRD Corp and NFPA standards. 

The chosen style is **Corporate / Modern** with a focus on **Precision Minimalism**. It avoids the playful aesthetics of general edtech, instead adopting a "compliance-first" interface that feels like a professional tool rather than a casual app. 

Key attributes include:
- **Functional Clarity:** Heavy use of whitespace and structured grids to ensure safety-critical information is never obscured.
- **Authority:** High-contrast typography and a rigid adherence to a professional color palette.
- **Tactile Reliability:** Subtle depth through tonal layering rather than aggressive shadows, ensuring the UI feels grounded and stable.
- **Cultural Adaptability:** Layouts are designed to remain balanced across five languages (English, Bengali, Spanish, French, and Hindi), respecting the different visual densities of Latin and non-Latin scripts.

## Colors

The palette is anchored by the **AERIX Red (#D2232A)**, a color that signals urgency and authority in safety contexts. It is used as the primary action color and for critical brand touchpoints. **Amber (#FFA729)** serves as a secondary accent, primarily for progress indicators, certifications, and points-based gamification, balancing the intensity of the red.

The ink color is a sophisticated **Deep Slate (#0F1F1F)** rather than pure black, providing better readability and a more premium feel. 

**Color Usage Guidelines:**
- **Primary Red:** Used for the PWA status bar, primary buttons, and top app bar branding.
- **Secondary Amber:** Specifically reserved for "Earned" states, such as points balances, quiz success highlights, and premium certification badges.
- **Neutral Grays:** Derived from the primary neutral (#0F1F1F) to ensure a cohesive tonal relationship.
- **Localization Note:** Ensure that semantic colors (Red/Green) are accompanied by icons or clear text labels to remain accessible across different cultural interpretations of color.

## Typography

The system utilizes **IBM Plex Sans** across all levels. This typeface was selected for its corporate, systematic, and reliable character, which aligns perfectly with the brand's "professional safety" identity. Crucially, IBM Plex offers excellent legibility in technical contexts and robust support for international scripts, ensuring Hindi and Bengali characters render with the same clinical precision as Latin text.

**Typography Rules:**
- **Hierarchy:** Use `headline-lg` strictly for page titles and critical dashboard summaries.
- **Internationalization:** When rendering non-Latin scripts (Hindi/Bengali), increase line-height by 10% automatically to prevent glyph clipping.
- **Labels:** Small labels use uppercase with tracking for better scannability in technical lists and meta-data blocks.

## Layout & Spacing

The design system uses a **Fluid Grid** model optimized for the 360px–430px mobile viewport. It follows an 4px incremental scale to ensure mathematical consistency across all UI components.

**Layout Specifications:**
- **Safe Margins:** A 16px horizontal margin is mandatory for all screen edges to ensure content is not obscured by physical device cases or screen curves.
- **Vertical Rhythm:** Elements follow a "Stack" model (8px, 16px, 24px) to create clear grouping and hierarchy.
- **Touch Targets:** All interactive elements, particularly the bottom tab bar and course player controls, adhere to a 44px minimum touch target.
- **PWA Navigation:** The bottom navigation bar is fixed, with the top app bar being contextual. In lesson views, the top bar should include a "Progress Indicator" that remains visible during scroll.

## Elevation & Depth

This design system uses **Tonal Layers** and **Low-Contrast Outlines** to convey hierarchy, avoiding heavy drop shadows that can feel cluttered on smaller mobile screens.

- **Level 0 (Surface):** The base background (#FFFFFF).
- **Level 1 (Card):** Uses a 1px border (#E2E8E8) with a very subtle, large-radius shadow (Y: 2px, Blur: 8px, 4% Opacity) to separate course cards from the background.
- **Level 2 (Active/Floating):** Used for Bottom Sheets and the Bottom Tab Bar. These surfaces use a backdrop blur (10px) and a slightly more defined shadow (Y: -2px, Blur: 12px, 8% Opacity) to indicate they sit above the primary content.
- **Interaction:** When a card is pressed, it should "depress" by removing its shadow and adding a subtle inner tint (#F4F7F7) to provide haptic-visual feedback.

## Shapes

The shape language is **Soft (0.25rem)**. This provides a professional, "modern industrial" feel—avoiding the overly rounded "bubbly" look of consumer apps while still feeling contemporary.

- **Buttons & Inputs:** Use the base 4px (0.25rem) radius.
- **Course Cards & Containers:** Use `rounded-lg` (8px / 0.5rem) to provide a clear container identity.
- **Bottom Sheets:** Only the top corners are rounded (12px / 0.75rem) to emphasize their emergence from the bottom of the device.
- **Avatars & Points Badges:** These are the only exceptions, utilizing **Pill-shaped** or **Circular** geometry to distinguish personal and gamified data from functional UI.

## Components

### Buttons
- **Primary:** Background AERIX Red, text White. No gradient. 
- **Secondary:** Border 1px AERIX Red, text AERIX Red. Background transparent.
- **Points/Action:** Background Amber, text Deep Slate. Used exclusively for "Redeem" or "Claim" actions.

### Cards
- **Course Card:** Vertical layout for discovery, horizontal for "My Courses" list. Must include a progress bar (Amber) and a "Level" badge (Small Label style).
- **Status Badges:** Solid background with low-opacity (15% tint of the semantic color) and high-contrast text for "Certified," "In Progress," and "Required."

### Navigation
- **Bottom Tab Bar:** Active state indicated by AERIX Red icon and label. Non-active items are Deep Slate at 50% opacity. 
- **Top App Bar:** Centered title for navigation pages. The AERIX logo should replace the title on the Home Dashboard.

### Inputs & Form Fields
- Labels are always visible (Label-md style). 
- 1px border (#E2E8E8) that turns AERIX Red on focus. 
- Error states must include a 16x16px warning icon; do not rely on red text alone.

### Bottom Sheets
- Used for: Course curriculum selection, Language switching, and Filter options.
- Includes a 40x4px gray drag handle at the top.

### Feedback & States
- **Skeleton Screens:** Use a light gray (#F4F7F7) pulse animation for all loading states to maintain perceived performance.
- **Offline Mode:** A persistent, slim top-banner in Deep Slate with white text "You are currently offline. Showing cached content."