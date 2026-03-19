# Design System: The Modern Archivist

## 1. Overview & Creative North Star
**Creative North Star:** **"The Curated Sanctuary."**

We are intentionally avoiding the cold, clinical feel of most digital portals and leaning into a tactile, collected reading room experience. The interface should feel like a wide wooden desk with layered pages and soft light.

- **Mood:** warm, calm, quiet, curated
- **Structure:** as much as possible, the UI should feel like stacked paper/stock rather than hard-lined boxes
- **Spatial approach:** prefer **asymmetry**, heavy negative space, and clear focal areas (e.g., the login “sheet” is an anchored card, not centered in a grid)

---

## 2. Colors & Surface Philosophy

### Core color palette (Tailwind tokens)
These colors are defined in `frontend/tailwind.config.js` as Tailwind color keys.

| Token | Value | Role |
|------|-------|------|
| `background` | `#fcffdc` | Base desk surface.
| `surface` | `#fcffdc` | Background layer (same as `background`).
| `surface-container` | `#f6f4eb` | Section surfaces (work areas).
| `surface-container-low` | `#fcf9f2` | Secondary surfaces.
| `surface-container-lowest` | `#ffffff` | Active card surface (forms, modals).
| `surface-container-high` | `#f0eee5` | Input backgrounds and small surfaces.
| `surface-container-highest` | `#eae8de` | Slightly elevated surface.
| `surface-variant` | `#eae8de` | Tint for contained content blocks.
| `surface-dim` | `#e5e3d9` | Muted background fills (hover, secondary panels).
| `primary` | `#566956` | Main action color.
| `primary-dim` | `#4a5d4b` | Deeper primary for gradients.
| `tertiary` | `#616935` | Accent / secondary action.
| `tertiary-container` | `#eaf4b3` | Accent background.
| `secondary` | `#57657a` | Link / subtle action color.
| `secondary-container` | `#d4e4fc` | Glow and background accent.
| `error` | `#ae4025` | Error & destructive states.
| `outline` | `#818178` | Subtle boundary (ghost border).
| `outline-variant` | `#bbb9b0` | Lighter boundary.
| `on-surface` | `#383831` | Primary text.
| `on-surface-variant` | `#65655d` | Secondary text.
| `on-primary` | `#ffffff` | Text on primary.
| `on-tertiary-container` | `#555c2a` | Text on tertiary container.
| `on-error-container` | `#6e1400` | Text on error container.

> **No-Line Rule**: avoid 1px solid borders for sectioning. Use tonal shifts and subtle ghost borders instead.

### Surface hierarchy (stacked paper)
Treat UI as layers of paper:
1. **Base layer:** `background` (wide desk)
2. **Section layer:** `surface-container` (work area)
3. **Action layer:** `surface-container-lowest` (active sheet/card)

---

## 3. Signature Textures & Gradients

### Library Glow
A soft radial glow behind the main content, using `secondary-container`:
- `radial-gradient(circle at center, #d4e4fc 0%, transparent 70%)`
- Low opacity (≈15%)

### CTA depth
Use a subtle vertical gradient on primary buttons:
- from `primary` (`#566956`) at the top
- to `primary-dim` (`#4a5d4b`) at the bottom

---

## 4. Typography: The Editorial Voice

### Type roles
- **Headline / Display:** `Newsreader` (serif)
- **Body / Labels:** `Public Sans` (sans-serif)

### Hierarchy rules
- Big scale jump between headline and body text (e.g., `headline-lg` → `body-md`).
- Use serif only for key editorial headlines and titles.

### Tailwind usage
Tailwind font families are defined in `tailwind.config.js`:
- `font-headline` → `Newsreader`
- `font-body` → `Public Sans`
- `font-label` → `Public Sans`

---

## 5. Elevation & Depth

### Tonal layering
Use surfaces and opacity to imply depth. Shadows should be soft and subtle.

### Ambient shadow (Library Shadow)
Use a gentle shadow for floating elements:
- Color: `on-surface` (6% opacity)
- Blur: `32px`
- Offset: `8px` y

### Ghost border
When definition is needed (fields, cards), use:
- Color: `outline-variant` at 15% opacity
- No strong lines or hard edges

### Glassmorphism (nav / overlays)
For floating navigation bars:
- `backdrop-blur: 12px`
- semi-transparent fill using `surface-bright` or `surface-container`

---

## 6. Components

### Inputs (Soft Entry)
- Background: `surface-container-high`
- Border: none except a bottom outline (2px) using `outline`
- Focus: background → `surface-container-lowest`, bottom outline → `primary`
- Padding: `spacing-4` (1.4rem) for breathing room

### Buttons (The Seal)
- Primary button
  - Background: gradient `primary` → `primary-dim`
  - Text: `on-primary`
  - Border radius: `0.75rem`
- Secondary button
  - Background: `secondary-container`
  - Text: `on-secondary`

### Cards & lists
- No dividers. Use vertical spacing (`spacing-3`) or hover tone shifts (`surface-container-low`).

### Library UI components (future)
- **Book Cover Micro-Cards:** `roundedness-sm` + `surface-dim` overlay with hover reveal.
- **Availability chips:**
  - “In Stock”: `tertiary-container` + `on-tertiary-container`
  - “On Loan”: `error-container` + `on-error-container`

---

## 7. Do’s and Don’ts

### Do
- Use asymmetry: place login module off-center like a book on a desk
- Prefer muted tones for secondary elements
- Use `background` (#fcffdc) for large areas instead of pure white

### Don’t
- Don’t use `#000000`; use `on-surface` (#383831) instead
- Don’t use default “system blue” links; use `secondary` or `tertiary`
- Don’t stack more than three surface levels; instead increase spacing

---

## Where this lives in code
- Color tokens: `frontend/tailwind.config.js`
- Base styles: `frontend/src/index.css`
- Example page: `frontend/src/components/LoginView.js` (login layout)

---

### How to contribute
1. Add new tokens to `tailwind.config.js`.
2. Document the token in this file.
3. Prefer Tailwind utility classes rather than introducing new CSS when possible.
