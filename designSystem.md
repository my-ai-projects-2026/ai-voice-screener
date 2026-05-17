---
name: Resonance
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#45464d'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#001a42'
  on-tertiary-container: '#3980f4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#d8e2ff'
  tertiary-fixed-dim: '#adc6ff'
  on-tertiary-fixed: '#001a42'
  on-tertiary-fixed-variant: '#004395'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  transcript-text:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.8'
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  score-display:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '700'
    lineHeight: '1.0'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style
The design system is engineered for high-stakes recruitment environments where clarity, speed, and trust are paramount. The brand personality is **Professional, Objective, and Efficient**, designed to reduce the cognitive load on recruiters while providing a welcoming, frictionless interface for job applicants.

The visual style follows a **Corporate/Modern** aesthetic with **Minimalist** leanings. It prioritizes information density without sacrificing legibility. The UI utilizes a "Focus-First" philosophy, where interactive elements (audio controls, scoring) are distinct and tactile, while structural elements remain unobtrusive to ensure transcripts and data remain the primary focus.

## Colors
The palette is rooted in **Trust-building Deep Blues** to establish authority and stability. **Calm Teals** are utilized for success states, high-scoring indicators, and confirmation actions, providing a psychologically reassuring feedback loop. 

- **Primary:** Deep Slate Blue (#0F172A) for typography, primary navigation, and high-emphasis buttons.
- **Secondary:** Teal (#0D9488) for confidence scores, progress indicators, and "Pass" status.
- **Accent:** Electric Blue (#3B82F6) reserved for active audio states and focused interactive elements.
- **Neutral:** A range of Slate Grays are used to define the information hierarchy in dense data tables and secondary labels.
- **Backgrounds:** Pure white (#FFFFFF) for primary content cards, with a subtle cool-gray tint (#F8FAFC) for page backgrounds to reduce glare during long sessions.

## Typography
The design system utilizes **Inter** exclusively to leverage its exceptional legibility and systematic character. 

- **Transcripts:** Use the `transcript-text` style, featuring a slightly increased line height (1.8) to ensure readability during rapid scanning. 
- **Hierarchy:** Strong weight differentiation (700 for headlines, 400 for body) helps recruiters distinguish between candidate names and their responses.
- **Numerical Data:** Scoring and AI-derived metrics use `score-display` to stand out within the layout.
- **Accessibility:** All body text maintains a minimum size of 14px to ensure inclusivity across diverse age groups in HR departments.

## Layout & Spacing
The layout follows a **Hybrid Grid** model:
- **Recruiter Dashboard (Desktop):** A 12-column fluid grid designed for density. It allows for multi-pane views where a candidate list (left), transcript (center), and AI insights (right) can coexist.
- **Applicant Interface (Mobile):** A single-column fluid layout with a focus on safe margins (16px) and large touch targets for audio recording.

The spacing rhythm is built on an **8px baseline**. Padding within cards should be generous (24px) to separate distinct candidate entries, while data tables use tighter vertical padding (12px) to maximize the number of rows visible above the fold.

## Elevation & Depth
This design system uses **Tonal Layers** and **Ambient Shadows** to create a structured hierarchy without visual clutter.

- **Level 0 (Surface):** The background (#F8FAFC) where the primary structure sits.
- **Level 1 (Cards):** Pure white surfaces with a soft, diffused shadow (0px 4px 6px -1px rgba(0,0,0,0.05)). This is used for candidate profile cards and individual question modules.
- **Level 2 (Interaction):** Elements like active play buttons or hovered table rows use a more pronounced shadow (0px 10px 15px -3px rgba(0,0,0,0.1)) to indicate interactivity.
- **Outlines:** Subtle 1px borders (#E2E8F0) are used instead of shadows for secondary containers (like search bars) to keep the UI clean and grounded.

## Shapes
The shape language is **Rounded**, striking a balance between modern friendliness and professional discipline.

- **Standard Elements:** Buttons, input fields, and cards utilize a **0.5rem (8px)** radius.
- **Interactive Badges:** Scoring chips and status indicators use **1rem (16px)** or full pill-shaping to distinguish them from structural UI blocks.
- **Audio Waveforms:** Waveform bars should have rounded caps to avoid the aggressive look of sharp vertical lines.

## Components

### Audio Controls
The waveform is the centerpiece. The "Active" state should utilize the Primary Blue, while "Played" segments transition to the Secondary Teal. Play/Pause buttons must be a minimum of 48x48px for mobile accessibility.

### Scoring Badges
Use a "Confidence Score" component: a semi-bold numerical value paired with a subtle horizontal progress bar. The bar color-codes based on score: Teal (80-100), Slate Blue (50-79), and a Neutral Warm Gray (0-49) to avoid overly negative "Red" associations.

### Data Tables
Tables are designed for high density. Column headers use `label-caps` typography. Row height is fixed at 56px to ensure a large enough click-target for row-selection while maintaining data density.

### Input Fields
Standardized with an 8px radius and a 1px Slate-200 border. Focus states must use a 2px Primary Blue ring with an offset to ensure high visibility for keyboard navigation.

### Transcripts
Displayed in a chat-like format or a continuous scroll. Speaker labels ("AI" vs. "Candidate") must be differentiated by weight and color (AI in Neutral Gray, Candidate in Primary Blue).
