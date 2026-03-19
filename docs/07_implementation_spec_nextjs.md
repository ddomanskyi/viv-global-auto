# 07_implementation_spec_nextjs.md

## Purpose

This document defines how the VIV Global Auto website must be implemented from scratch inside the current project root.

The repository currently contains only documentation files inside the `docs/` directory. AI agents or developers must create the full website codebase in the project root, install all required dependencies, configure the project correctly, and ensure the site can be run locally without additional manual setup beyond installing dependencies and starting the dev server.

The implementation must strictly follow the other documentation files in `docs/`.

---

## Current Repository State

Current structure:

- root project folder
- `docs/` folder with project documentation

There is no application code yet.

The agent must create the website project from zero in the root directory, while keeping the `docs/` folder untouched.

---

## Implementation Goal

Create a production-ready, responsive, SEO-friendly, dark premium landing page for VIV Global Auto using a modern React-based stack.

The result must:

- run locally without additional architecture decisions
- follow the design and content documentation
- support future scaling
- be easy to maintain
- be suitable for deployment later

---

## Recommended Stack

Use the following technical stack:

- Next.js
- React
- TypeScript
- Tailwind CSS
- App Router architecture
- ESLint
- Prettier
- class-variance-authority for component variants
- clsx and tailwind-merge for class composition
- lucide-react for icons
- Framer Motion for subtle animations only

Optional but recommended:
- React Hook Form for the contact form
- Zod for form validation

Do not add unnecessary heavy UI libraries.

Avoid:
- Material UI
- Bootstrap
- large component kits
- slider libraries unless truly needed
- animation-heavy packages

---

## Project Location Rules

All application code must be created in the project root.

The `docs/` folder must remain as documentation only.

Do not nest the application inside an extra subfolder unless explicitly requested.

Correct target structure:

- `/app`
- `/components`
- `/lib`
- `/public`
- `/styles` or equivalent if needed
- `/docs`

---

## Project Bootstrapping Rules

The agent must initialize a Next.js project configured with:

- TypeScript enabled
- App Router enabled
- Tailwind CSS enabled
- ESLint enabled

The result must include all required config files so the project can be started with a normal local workflow.

Do not rely on incomplete scaffolding.
Do not leave placeholder config in a broken state.

---

## Expected Root File Structure

After setup, the repository should look approximately like this:

```text
/
├─ app/
│  ├─ favicon.ico
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ sitemap.ts
│
├─ components/
│  ├─ layout/
│  │  ├─ Header.tsx
│  │  ├─ Footer.tsx
│  │  └─ Section.tsx
│  │
│  ├─ sections/
│  │  ├─ HeroSection.tsx
│  │  ├─ SocialSection.tsx
│  │  ├─ AboutSection.tsx
│  │  ├─ TrustSection.tsx
│  │  ├─ ProcessSection.tsx
│  │  ├─ ReviewsSection.tsx
│  │  └─ ContactSection.tsx
│  │
│  ├─ ui/
│  │  ├─ Button.tsx
│  │  ├─ Card.tsx
│  │  ├─ Container.tsx
│  │  ├─ SectionHeading.tsx
│  │  ├─ SocialButton.tsx
│  │  ├─ Input.tsx
│  │  ├─ Textarea.tsx
│  │  └─ Badge.tsx
│  │
│  └─ shared/
│     ├─ Logo.tsx
│     ├─ SocialLinks.tsx
│     └─ StatPills.tsx
│
├─ lib/
│  ├─ constants.ts
│  ├─ navigation.ts
│  ├─ seo.ts
│  ├─ utils.ts
│  └─ validators/
│     └─ contactForm.ts
│
├─ public/
│  ├─ logo/
│  │  ├─ viv-logo.png
│  │  └─ viv-logo-mark.png
│  ├─ og/
│  │  └─ og-image.jpg
│  └─ icons/
│
├─ docs/
│  ├─ 01_project_overview.md
│  ├─ 02_brand_and_visual_direction.md
│  ├─ 03_information_architecture_and_wireframe.md
│  ├─ 04_content_strategy_ua.md
│  ├─ 05_ui_ux_rules.md
│  ├─ 06_seo_spec.md
│  └─ 07_implementation_spec_nextjs.md
│
├─ .eslintrc.json or eslint.config.*
├─ .gitignore
├─ next.config.*
├─ package.json
├─ postcss.config.*
├─ prettier.config.* (recommended)
├─ tailwind.config.* (if required by chosen Tailwind setup)
├─ tsconfig.json
└─ README.md

The exact config filenames may vary depending on the chosen modern setup, but the final project must be complete and runnable.

⸻

Architecture Rules

Use a clean component-driven structure.

Component layers

1. app/
Routing, layout, metadata, page composition.

2. components/sections/
Large homepage sections.

3. components/ui/
Reusable UI primitives.

4. components/layout/
Header, footer, layout wrappers.

5. components/shared/
Smaller reusable feature components.

6. lib/
Constants, helpers, validators, SEO utilities.

Do not place all code in page.tsx.
The homepage must be composed from modular sections.

⸻

App Router Rules

Use App Router.

Required files
	•	app/layout.tsx
	•	app/page.tsx
	•	app/globals.css

Optional but recommended:
	•	app/sitemap.ts
	•	app/robots.ts
	•	custom not-found.tsx only if needed later

Page composition rule

app/page.tsx should remain clean and mostly assemble section components.

Recommended approach:
	•	import homepage sections
	•	render sections in correct order
	•	avoid large inline JSX blocks

⸻

Styling Rules

Use Tailwind CSS as the main styling system.

Styling principles
	•	use utility classes for layout and spacing
	•	create reusable UI primitives where duplication appears
	•	use semantic constants for repeated data
	•	keep class strings readable

Required styling features
	•	dark premium visual style
	•	responsive spacing
	•	hover states
	•	accessible focus states
	•	subtle transitions
	•	consistent rounded corners
	•	subtle borders
	•	minimal blue accent usage

Global CSS rules

app/globals.css must contain:
	•	Tailwind imports/directives
	•	CSS reset or normalization if needed
	•	body background and text color defaults
	•	selection styling
	•	smooth scrolling
	•	reusable CSS variables for theme tokens if helpful

⸻

Theme / Design Tokens

The project should define a small design token system, either through CSS variables, Tailwind theme extension, or both.

Recommended tokens:

Colors
	•	background
	•	surface
	•	surface-muted
	•	text-primary
	•	text-secondary
	•	border-subtle
	•	accent-blue
	•	accent-blue-soft

Radius
	•	small
	•	medium
	•	large

Shadows
	•	soft
	•	elevated

Spacing logic

Match the spacing rules from 05_ui_ux_rules.md.

Do not hardcode random values inconsistently across the app.

⸻

Required Homepage Composition

The homepage must be built from these sections in this exact order:
	1.	Header
	2.	Hero section
	3.	Social media section
	4.	About section
	5.	Trust / advantages section
	6.	Process section
	7.	Reviews section
	8.	Contact section
	9.	Footer

Each section must be implemented as a separate component.

⸻

Required Section Files

The following section components must exist:
	•	HeroSection.tsx
	•	SocialSection.tsx
	•	AboutSection.tsx
	•	TrustSection.tsx
	•	ProcessSection.tsx
	•	ReviewsSection.tsx
	•	ContactSection.tsx

Each file should export one main component.

Keep sections readable and isolated.

⸻

Required UI Components

At minimum, create reusable components for:
	•	Button
	•	SocialButton
	•	Card
	•	Container
	•	SectionHeading
	•	Input
	•	Textarea

If needed, also create:
	•	Badge
	•	StatPills
	•	IconLink
	•	Section wrapper

Do not over-engineer, but do not duplicate large chunks of UI.

⸻

Data and Content Handling

For version 1, content can live inside lib/constants.ts or split into dedicated constants files.

Recommended categories:
	•	navigation items
	•	social links
	•	hero stats
	•	trust cards
	•	process steps
	•	review items
	•	contact placeholders

This allows easy editing without rewriting component markup.

Avoid hardcoding all text directly inside each JSX component if it makes maintenance harder.

⸻

Placeholder Strategy

The first version will use placeholders for some business data.

Use clearly marked placeholders for:
	•	Instagram URL
	•	TikTok URL
	•	Facebook URL
	•	phone number
	•	email if needed
	•	form submission endpoint if not yet connected

Placeholders should be centralized in one file, preferably lib/constants.ts.

Example format:
	•	https://instagram.com/placeholder
	•	https://tiktok.com/@placeholder
	•	https://facebook.com/placeholder

This makes later replacement quick and safe.

⸻

Logo and Assets Rules

The agent must assume logo files may later be added to /public/logo/.

For the first implementation:
	•	either use an image logo if provided
	•	or build a clean text-based temporary logo fallback

Do not block the project waiting for perfect assets.

If the provided logo image exists, use it.
If not, use a tasteful text fallback:
VIV Global Auto

Do not invent decorative fake logos.

⸻

SEO Implementation Rules

Implement SEO using Next.js metadata features.

Required metadata
	•	title
	•	description
	•	Open Graph title
	•	Open Graph description
	•	Open Graph image
	•	alternates if needed later

Sources

The metadata must follow 06_seo_spec.md.

Also implement
	•	app/sitemap.ts
	•	app/robots.ts

Use clean canonical behavior for the homepage.

⸻

Accessibility Rules

The implementation must include:
	•	semantic HTML
	•	proper heading hierarchy
	•	visible focus states
	•	accessible button labels
	•	aria-label where icon-only controls exist
	•	form labels associated with inputs
	•	good text contrast

Do not build the site as div soup.

Use:
	•	header
	•	main
	•	section
	•	footer
	•	nav
	•	form
	•	label
	•	button

⸻

Motion Rules

Use Framer Motion only for subtle enhancements.

Allowed:
	•	fade-in
	•	slight slide-up
	•	staggered reveal for cards
	•	small hover transitions

Do not make animation depend on heavy scroll logic.

If Framer Motion feels unnecessary, keep animations simple and minimal.

The site must remain fast and stable.

⸻

Header Implementation Rules

The header must be sticky.

Requirements:
	•	logo on the left
	•	navigation links
	•	visible social media actions
	•	mobile-friendly layout
	•	translucent at top
	•	darker on scroll

Implementation guidance:
	•	use a small client component only if scroll state is needed
	•	keep most of the app server-rendered where possible
	•	avoid turning the full page into a client component unnecessarily

⸻

Mobile Social Priority

This project is QR-driven, so mobile is critical.

The implementation must ensure that on small screens the following are visible without scrolling too far:
	•	company name
	•	short descriptor
	•	social buttons

Optional:
	•	sticky mobile social dock if implemented elegantly

Do not hide all social links inside a burger menu.

⸻

Contact Form Rules

The first version may implement the form in one of two modes:

Mode A — UI-only placeholder

Form is present visually, but submit action is temporarily mocked or disabled with clear internal placeholder logic.

Mode B — ready for integration

Form uses React Hook Form + Zod validation and submits to a placeholder handler or future API route.

Recommended path:
Implement the form UI with validation-ready architecture, even if final submission endpoint is not connected yet.

Required fields
	•	name
	•	phone
	•	car interest
	•	budget
	•	comment

Validation

Basic client-side validation only for version 1:
	•	required fields where needed
	•	phone not empty
	•	trim whitespace

Do not overcomplicate validation logic yet.

⸻

API / Backend Rules

For version 1, do not build a heavy backend.

If form submission is implemented, use one of these options:
	•	local placeholder handler
	•	simple API route scaffold
	•	console mock with clear TODO comment

The goal is to keep the project launch-ready without inventing backend complexity.

⸻

Utility Libraries

Recommended utility packages:
	•	clsx
	•	tailwind-merge
	•	class-variance-authority

These help keep components clean and scalable.

Create a cn() helper inside lib/utils.ts.

⸻

File Quality Rules

Every major component should be:
	•	typed with TypeScript
	•	readable
	•	small enough to maintain
	•	split when it grows too large

Avoid:
	•	giant 500-line files
	•	repeating the same class strings everywhere
	•	putting constant data inline in every section

⸻

Code Style Rules

Use a consistent code style.

Recommended:
	•	single responsibility per component
	•	named constants for repeated values
	•	clean import ordering
	•	no dead code
	•	no commented-out code blocks

Set up ESLint.
Set up Prettier if possible.

The repository should be easy to work with after generation.

⸻

README Requirement

Create a README.md in the project root.

It must include:
	•	project name
	•	short description
	•	setup steps
	•	install command
	•	dev server command
	•	build command
	•	notes about placeholder links
	•	where to edit content
	•	where to update social links

The README should allow a developer to clone the repo, install dependencies, and start the site immediately.

⸻

Environment Variables

If no environment variables are required for version 1, do not invent unnecessary .env usage.

If the contact form later needs integration, note that environment variables may be introduced later.

For now, keep setup simple.

⸻

Agent Execution Checklist

When an AI agent starts implementation, it must do the following in order:
	1.	Read all files inside docs/
	2.	Initialize the Next.js app in the root project folder
	3.	Install required dependencies
	4.	Configure Tailwind, TypeScript, linting, and formatting
	5.	Create the full folder structure
	6.	Implement reusable UI primitives
	7.	Implement all homepage sections
	8.	Connect the homepage in app/page.tsx
	9.	Add metadata, sitemap, and robots config
	10.	Add placeholder assets and placeholder social links
	11.	Create README with run instructions
	12.	Ensure the project runs locally without errors

⸻

Definition of Done

The implementation is complete only if:
	•	the app runs locally
	•	there are no missing imports or broken files
	•	the homepage is fully assembled
	•	the layout is responsive
	•	social buttons are visible and working with placeholder links
	•	documentation folder remains untouched
	•	content matches the content strategy
	•	styling follows the brand and UI rules
	•	the codebase is modular and maintainable

⸻

Final Instruction for AI Agents

Build the website directly in the current repository root, using the docs/ folder as the source of truth.

Do not redesign the project from scratch.
Do not ignore the documented content or visual direction.
Do not create unnecessary architecture complexity.

The final result must be a clean, runnable, premium one-page website that can be started locally immediately after dependency installation.