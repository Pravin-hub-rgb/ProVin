# HTML + CSS Roadmap

Vin's personal roadmap for learning HTML and CSS, one topic per lecture, ending with a responsive landing page project.

## The Goal

Learn HTML structure and CSS styling well enough to build and style real web pages — pages that remember state, open dialogs, and react to the browser — then combine both into a responsive landing page.

## Setup and Tools

- **Editor:** VS Code.
- **Preview:** any modern browser (Chrome/Edge/Firefox).
- **No install needed:** HTML and CSS run directly in the browser.
- **Styling approach:** plain CSS first; understand the fundamentals before frameworks.

## Mental Model

- HTML gives the page **structure and meaning** (headings, paragraphs, links, forms, media).
- CSS gives the page **look and layout** (colors, spacing, typography, flexbox, grid, responsive design).
- HTML is the content; CSS is the presentation. Keep them separate where possible.

## The Course as a Tree

Read it top to bottom — the numbered lectures are the path, and the two **Good to Know** shelves hold everything that stepped out of the ranked core (full lectures, original numbers) plus short awareness notes grouped by theme. Nothing on a shelf gates anything on the path.

```text
HTML + CSS
├── Module 0 — How HTML and CSS Work  (conceptual only, no coding)
│   ├── 0.0 Why the Web Exists
│   ├── 0.1 What HTML and CSS Are
│   └── 0.2 How the Browser Turns Files into a Page
│
├── Module 1 — HTML Basics  (project: small semantic pages)
│   ├── 1.0 Introduction
│   ├── 1.1 Editors
│   ├── 1.2 Basic Structure
│   ├── 1.3 Elements
│   ├── 1.4 Attributes
│   ├── 1.5 Headings
│   ├── 1.6 Paragraphs
│   ├── 1.7 Formatting
│   ├── 1.9 Comments
│   ├── 1.10 Links
│   ├── 1.11 Images
│   ├── 1.12 Lists
│   ├── 1.13 Tables
│   ├── 1.14 Block and Inline Elements
│   ├── 1.15 How to View, Inspect, and Debug
│   ├── 1.17 Head Element
│   ├── 1.18 Iframes
│   ├── 1.19 Semantic HTML
│   ├── 1.20 SEO Basics
│   └── 1.25 async, defer & How the Browser Fixes Your Mistakes
│
├── Module 2 — HTML Forms  (project: a complete form)
│   ├── 2.0 Forms
│   ├── 2.1 Form Attributes
│   ├── 2.2 Form Elements
│   ├── 2.3 Input Types
│   ├── 2.4 Input Attributes
│   ├── 2.5 Input Form Attributes
│   └── 2.6 Accessibility
│
├── Module 4 — HTML Media, APIs & Interactive Elements
│   ├── 4.0 Media
│   ├── 4.1 Video
│   ├── 4.2 Audio
│   ├── 4.4 YouTube Embedding
│   ├── 4.5 What HTML APIs Are
│   ├── 4.6 Web Storage — localStorage & sessionStorage
│   └── 4.11 Dialog, Popover & Details
│
├── Good to Know — HTML  (optional shelf — read in any order)
│   ├── The Good to Know Shelf  (how this folder works)
│   │
│   ├── moved lectures (original course numbers)
│   │   ├── 1.8 Quotations
│   │   ├── 1.16 Computer Code Elements
│   │   ├── 1.21 HTML Entities
│   │   ├── 1.22 Symbols and Emojis
│   │   ├── 1.23 URL Encoding
│   │   ├── 1.24 HTML vs XHTML
│   │   ├── 3.0 Canvas
│   │   ├── 3.1 SVG
│   │   ├── 4.3 Plug-ins
│   │   ├── 4.7 Drag and Drop API
│   │   ├── 4.8 Geolocation & Clipboard APIs
│   │   ├── 4.9 History API
│   │   └── 4.10 Fetch API
│   │
│   └── awareness notes (what it is, one example, support status)
│       ├── Web Components
│       ├── Embeds & Extras  (iframe sandbox, <picture>, contenteditable)
│       └── Markup Extras  (ARIA roles, structured data, web workers, obsolete elements)
│
├── Module 5 — CSS Basics  (projects: navbar, dropdown, gallery, layout)
│   ├── 5.1 CSS & The Browser — How Styles Reach the Screen
│   ├── 5.2 Applying CSS & Rule Syntax
│   ├── 5.3 Selectors & The First Specificity Fight
│   ├── 5.4 Colors — Five Formats One Color
│   ├── 5.5 The Box Model — Content, Padding, Border, Margin
│   ├── 5.6 Text, Links, Lists & Your First Menu
│   ├── 5.7 Position — The Five Values
│   ├── 5.8 Z-Index & Stacking Context
│   ├── 5.9 Overflow & Float
│   ├── 5.10 Combinators, Pseudo-Classes, Pseudo-Elements & Opacity
│   ├── 5.11 Comments, Backgrounds, Borders & Outline
│   ├── 5.12 Max/Min Width, Margin Collapse & Text Spacing
│   ├── 5.13 Units — px, %, vh, em, rem
│   ├── 5.14 Specificity in Full & !important
│   ├── 5.15 Centering — Three Tools
│   ├── 5.16 Attribute Selectors, Forms & Tables
│   ├── 5.17 Navbar, Dropdown, Gallery, Layout & Icons
│   ├── 5.18 White-Space, Comments & Stacking Context
│   └── 5.19 CSS Custom Properties
│
├── Module 6 — CSS Advanced  (one problem per file, cause and effect)
│   ├── 6.1 Rounded Corners
│   ├── 6.9 2D Transforms
│   ├── 6.11 Transitions
│   ├── 6.12 Animations
│   ├── 6.13 Object-fit
│   ├── 6.14 Object-position
│   ├── 6.19 Tooltips
│   ├── 6.20 Pagination
│   ├── 6.23 Media Queries
│   └── 6.24 CSS Debugging Checklist
│
├── Module 7 — CSS Flexbox
│   ├── 7.0 Intro
│   ├── 7.1 Flex Container
│   ├── 7.2 Flex Items
│   └── 7.3 Flex Responsive
│
├── Module 8 — CSS Grid
│   ├── 8.0 Intro
│   ├── 8.1 Grid Container
│   ├── 8.2 Grid Items
│   ├── 8.3 Grid 12-column Layout
│   └── 8.4 Wander Notes Project
│
├── Module 9 — Project: Responsive Landing Page
│   ├── 9.0 HTML Structure
│   ├── 9.1 CSS Styling
│   ├── 9.2 Responsive Layout
│   └── 9.3 Final Polish
│
├── Good to Know — CSS  (optional shelf — read in any order)
│   ├── The Good to Know Shelf  (how this folder works)
│   │
│   ├── moved lectures (original course numbers)
│   │   ├── 6.2 Border Images
│   │   ├── 6.3 Shadows
│   │   ├── 6.4 Gradients
│   │   ├── 6.5 Colors
│   │   ├── 6.6 Backgrounds
│   │   ├── 6.7 Text Effects
│   │   ├── 6.8 Custom Fonts
│   │   ├── 6.10 3D Transforms
│   │   ├── 6.15 Image Styling
│   │   ├── 6.16 Image Modal
│   │   ├── 6.17 Masking
│   │   ├── 6.18 Buttons
│   │   ├── 6.21 Multiple Columns
│   │   └── 6.22 User Interface
│   │
│   └── awareness notes (what it is, one example, support status)
│       ├── Modern CSS Features  (:has(), container queries, @layer, clamp(), nesting, subgrid, logical properties, aspect-ratio)
│       └── Tools From Job Posts  (Bootstrap, Sass, Tailwind, BEM)
│
├── Interview Prep
│   ├── HTML Interview Questions
│   └── CSS Interview Questions
│
└── HTML + CSS Roadmap  (this file)
```

## How to Walk It

1. **Module 0 → 1 → 2 → 4** in order: how the web works, then structure, then forms (ending with accessibility), then media and browser APIs. Every file opens with a problem the previous one left, so the order is the point.
2. **Good to Know — HTML** sits here because the HTML side is done — browse it once for recognition, or leave it for when a job post points at it.
3. **Module 5 → 6 → 7 → 8 → 9**: CSS from one rule to a full responsive project. Module 6's files are sequenced by cause and effect (each starts from the last file's open problem), so don't shuffle them.
4. **Good to Know — CSS** closes the course: the stepped-out lectures plus the two awareness notes (`Modern CSS Features`, `Tools From Job Posts`) that cover what's new in the language and what job posts name.
5. **Interview Prep** last (or any time after Module 6): shuffled questions and timed builds over everything above.

Numbers on the path have gaps on purpose — `1.8`, `3.0`, `6.2` and friends didn't vanish, they moved to the shelves, and their original numbers travel with them so you can always see where they used to sit.

## What Carries Over

HTML and CSS are the foundation of the web. React, Next.js, and every frontend framework ultimately render HTML and style it with CSS. Understanding the basics here makes later frameworks feel like tools on top of known building blocks.
