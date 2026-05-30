---
name: Estate Signature
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#424843'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#727972'
  outline-variant: '#c2c8c1'
  surface-tint: '#486550'
  primary: '#072414'
  on-primary: '#ffffff'
  primary-container: '#1e3a28'
  on-primary-container: '#85a48d'
  inverse-primary: '#aeceb5'
  secondary: '#5d5f5f'
  on-secondary: '#ffffff'
  secondary-container: '#dddddd'
  on-secondary-container: '#5f6161'
  tertiary: '#2b1c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#463000'
  on-tertiary-container: '#c79423'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#caebd0'
  primary-fixed-dim: '#aeceb5'
  on-primary-fixed: '#042111'
  on-primary-fixed-variant: '#314d3a'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#ffdea6'
  tertiary-fixed-dim: '#f6bd4b'
  on-tertiary-fixed: '#271900'
  on-tertiary-fixed-variant: '#5e4200'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-xl:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-lg:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.1em
  label-sm:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
---

## Brand & Style

This design system is engineered for the premium, boutique real estate market. The brand personality is prestigious, established, and exclusive. It targets high-net-worth individuals who value discretion, architectural excellence, and heritage. The emotional response should be one of quiet confidence and sophisticated luxury.

The visual style is **Minimalist with Tactile Accents**. It leverages heavy whitespace and a restricted, high-end color palette to let high-resolution architectural photography act as the primary visual driver. Elements are grounded and structured, avoiding trendy flourishes in favor of a timeless, editorial aesthetic that mirrors the quality of the properties represented.

## Colors

The palette is anchored by **Deep Green (#1E3A28)**, a color signifying stability, growth, and traditional luxury. This is used for primary brand moments and deep-toned backgrounds. **Light Gray (#EFEFEF)** serves as the secondary structural color, providing a soft alternative to pure white for layout sections and dividers.

The **Gold (#E6AF3E)** is reserved strictly for Call to Action (CTA) elements and high-priority indicators, creating a "jewelry" effect against the darker greens and whites. Text is rendered in a near-black neutral to maintain optimal legibility without the harshness of true black.

## Typography

The typography utilizes **Montserrat** exclusively to achieve a clean, geometric, and modern feel. For a boutique aesthetic, tracking is tightened on large display headings to feel more architectural, while labels and small captions use increased letter spacing and uppercase styling to evoke high-end fashion and editorial standards.

Headlines should be used sparingly to maintain the "less is more" philosophy. Body copy is set with a generous line height (1.6) to ensure effortless readability during long-form property descriptions.

## Layout & Spacing

This design system employs a **Fixed Grid** model for desktop to maintain a curated, editorial look, centered on the screen. On mobile and tablet, it transitions to a fluid system with generous side margins to ensure content never feels "cramped" against the device edges.

Spacing follows an 8px linear scale. Large-scale layout sections should favor "over-spacing"—using significant vertical padding (80px to 120px) to separate property features, which reinforces the feeling of luxury and breathing room.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layers** and **Low-Contrast Outlines**. Surfaces should feel flat and architectural. 

- **Primary Depth:** Use subtle background color shifts (e.g., moving from White to Light Gray) to distinguish sections.
- **Interactive Depth:** For cards and floating elements, use extremely soft, diffused shadows (0px 12px 32px rgba(0,0,0,0.04)).
- **Outlines:** Use 1px solid borders in #EFEFEF for structural separation in form fields and grid dividers. 
Avoid heavy dropshadows or complex gradients; the interface should feel "built" rather than "floating."

## Shapes

To maintain a sophisticated and professional appearance, the shape language is **Soft**. Sharp 0px corners feel too aggressive for luxury real estate, while highly rounded corners feel too "tech-oriented" or casual. A 0.25rem (4px) base radius provides a subtle softening of the geometric Montserrat-based UI while retaining a structured, formal silhouette.

## Components

### Buttons
- **Primary/CTA:** Background in Gold (#E6AF3E) with White text. Bold weight, uppercase label, 4px border-radius.
- **Secondary:** Deep Green (#1E3A28) outline with Deep Green text.
- **Tertiary:** Text-only with a subtle Gold underline on hover.

### Inputs & Form Fields
Fields use a Light Gray (#EFEFEF) background with a 1px border that darkens to Deep Green on focus. Labels sit above the field in the `label-sm` style.

### Cards
Property cards should be borderless with a clean white background. Imagery is the hero, occupying 60-70% of the card area. Use the soft shadow defined in the Elevation section on hover only to indicate interactivity.

### Navigation
The navigation bar is pinned and utilizes a transparent background that transitions to solid White on scroll. Links use `label-lg` for a refined, balanced look.

### Lists
Lists of property features use custom Deep Green icons or simple typographic bullets. Row height is generous (min 48px) to prevent visual clutter.