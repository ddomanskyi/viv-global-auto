# Design System Specification: VIV Global Auto

This document outlines the visual language and structural framework for a premium, high-end automotive import experience. It is designed to move beyond generic dark-mode templates, favoring a "Matte Graphite" editorial aesthetic that emphasizes calm authority, depth, and precision.

---

## 1. Overview & Creative North Star: "The Stealth Curator"

The Creative North Star for this design system is **The Stealth Curator**. Like a high-end showroom at midnight, the interface should feel expansive, quiet, and expensive. We achieve this by rejecting "standard" UI patterns—such as heavy borders and cluttered grids—in favor of **Tonal Layering** and **Intentional Asymmetry**.

Instead of boxing content, we let the negative space (the "void") define the flow. By using generous spacing (120px–160px) and varying levels of dark surfaces, we create a sense of "physical" depth that mimics tinted glass and matte carbon fiber.

---

## 2. Color & Surface Architecture

The palette is rooted in absolute blacks and graphite tones, punctuated by a singular "Cold Blue" accent that functions as a high-precision laser.

### Color Tokens
- **Background (`surface-dim`):** `#050505` — The foundation.
- **Surface Low (`surface-container-low`):** `#101010` — For subtle sectioning.
- **Surface High (`surface-container-high`):** `#161616` — For elevated interactive cards.
- **Accent (`primary-container`):** `#4D7CFF` — Used exclusively for micro-interactions and high-value CTAs.

### The "No-Line" Rule
To maintain a premium, seamless feel, **1px solid borders are strictly prohibited for sectioning.** 
*   **Correction:** Use a background shift (e.g., transitioning from `#050505` to `#101010`) to define a new section.
*   **The Ghost Border Fallback:** If accessibility requires a stroke (e.g., input fields), use `rgba(255,255,255,0.08)`. Never use 100% opaque borders.

### The Glass & Gradient Rule
Floating elements (modals, navigation bars) should utilize **Glassmorphism**. 
*   **Recipe:** Background `surface-variant` at 60% opacity + `backdrop-blur(20px)`.
*   **Signature Glows:** Use a subtle radial gradient of `#4D7CFF` at 5% opacity behind hero images to simulate "under-glow" lighting.

---

## 3. Typography: Editorial Authority

We use **Manrope** as a singular typeface to emphasize industrial precision. The hierarchy is extremely high-contrast to guide the eye through the "void."

| Level | Token | Size | Weight | Tracking | Purpose |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display** | `display-lg` | 3.5rem (56px) | 700 (Bold) | -0.02em | Hero Headlines |
| **Headline**| `headline-lg` | 2rem (32px) | 700 (Bold) | -0.01em | Section Headers |
| **Title** | `title-lg` | 1.375rem (22px) | 600 (Semi) | 0 | Card Titles |
| **Body** | `body-lg` | 1rem (16px) | 400 (Reg) | 0.01em | Long-form reading |
| **Label** | `label-md` | 0.75rem (12px) | 600 (Bold) | 0.05em | Micro-data/Caps |

**Usage Note:** Headings should use `#FFFFFF`. Body text should use `#E7E7E7` (High-contrast grey) to reduce eye strain against the black background, while meta-data uses `#B8B8B8` (Muted grey).

---

## 4. Elevation & Depth: Tonal Layering

We do not use drop shadows to indicate height; we use light.

1.  **The Layering Principle:** 
    *   Base Layer: `#050505`
    *   Secondary Content (Nested): `#101010`
    *   Interactive Elements (Cards): `#161616`
2.  **Ambient Shadows:** For "floating" objects (like a vehicle selector), use a wide-spread shadow: `0px 24px 80px rgba(0,0,0,0.5)`.
3.  **Roundedness:** All containers must use the **XL Radius (0.75rem / 12px)** for a modern, automotive feel. Smaller components (Chips/Buttons) use **LG (0.5rem / 8px)**.

---

## 5. Signature Components

### Primary CTA (Action)
*   **Style:** Solid `#4D7CFF` or a subtle gradient from `primary` to `primary-container`.
*   **Typography:** `label-md` (Uppercase, Bold).
*   **Interaction:** On hover, add a `0px 0px 20px rgba(77, 124, 255, 0.4)` outer glow.

### Product Cards (Vehicle Display)
*   **Container:** `surface-container-high` (`#161616`).
*   **Rule:** No dividers. Use **Spacing 10 (3.5rem)** to separate technical specs from the title.
*   **Image:** Use a subtle `outline-variant` (10% opacity) "Ghost Border" to define the image edge.

### Glass Navigation
*   **Position:** Fixed top, 100% width.
*   **Fill:** `rgba(14, 14, 14, 0.7)` with `backdrop-blur(12px)`.
*   **Bottom Edge:** A singular 1px line of `rgba(255,255,255,0.05)` to catch the light.

### Data Chips
*   **Visual:** `surface-container-highest` background with `on-surface-variant` text. 
*   **Context:** Use for vehicle specs (e.g., "V12 Twin Turbo"). No border.

---

## 6. Do’s and Don'ts

### Do
*   **Do** use asymmetrical layouts. Place a large image on the left and a small, high-detail spec sheet on the right with significant white space between.
*   **Do** use the Spacing Scale strictly. Gaps between sections should be `spacing-24` (8.5rem) minimum to maintain the luxury feel.
*   **Do** use "Matte" textures. Avoid glossy, high-saturation gradients.

### Don't
*   **Don't** use pure white backgrounds for cards; it breaks the "Stealth" immersion.
*   **Don't** use generic icons. Use thin-stroke (1.5pt) custom iconography that matches the Manrope font weight.
*   **Don't** crowd the interface. If an element isn't essential to the user's decision, remove it. Luxury is defined by what is left out.