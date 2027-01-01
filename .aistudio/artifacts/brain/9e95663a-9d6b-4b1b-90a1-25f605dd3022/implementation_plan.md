# Rehan Irfan — Interactive Personal Portfolio

A minimal dark obsidian and crisp cyan personal portfolio website for **Rehan Irfan**, built with pure HTML5, CSS3, Tailwind CSS, and Vanilla JavaScript. Every biographical detail, skill, course, and experience entry comes directly from the uploaded CV with zero invented credentials, paired with three playable browser mini games and a local CV-powered portfolio assistant.

## User Review & Critical Decisions

> [!IMPORTANT]
> The decisions below reflect your confirmed choices from Phase 1 and override any conflicting defaults from the original brief.

- **Confirmed Display Name**: **Rehan Irfan** (used consistently across the header, hero, SEO metadata, and contact section).
- **Confirmed CV Accuracy Policy**: Display the **Personal & Academic Projects** and **Coursework & Training** listed in your CV accurately without fabricating external project URLs, fake certificate issuers, or placeholder social profiles.
- **Confirmed Hero Visual**: No portrait photo in the hero; the landing view uses a clean typographic composition over a subtle ambient particle field with crisp cyan accents.
- **Confirmed Aesthetic Intensity**: **Minimal dark obsidian with crisp cyan accents only** (toning down heavy blue/purple neon gradients in favor of refined dark glassmorphism, clean hairline borders, and focused cyan highlights).
- **Contact & Social Links Approach**: Only real, working actions from your CV are wired (`mailto:Rehanirfan029@gmail.com`, `tel:03020326141`, one-click copy email, Karachi location display, and direct CV PDF download). Optional editable link hooks are documented in code comments so you can add GitHub or LinkedIn URLs later without shipping broken links.

## 1. Overview & Core Concept

- **What It Does**: Presents Rehan Irfan's Web Developer profile as a responsive, single-page interactive portfolio covering Home, About Me, Skills, Education, Experience, Projects, Certifications & Coursework, Mini Games, and Contact—augmented by a floating JavaScript portfolio assistant that answers visitor questions using verified CV data.
- **Target Audience / Persona**: Recruiters, educators, and fellow developers evaluating Rehan's front-end web development fundamentals, design taste, and interactive JavaScript execution.
- **Key Value**: Combines clean, truthful resume presentation with hands-on proof of HTML5, CSS3, and Vanilla JavaScript capability through three polished, self-contained games and an accessible dual-theme interface.

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **First Arrival**: Brief, smooth loading transition (under 700ms fade-out) reveals the sticky navigation bar and full-viewport hero featuring Rehan Irfan's name, typing role headline, CV-based summary, primary actions (`View Projects`, `Download CV`, `Contact Me`), and an interactive ambient particle canvas.
  2. **CV Exploration**: Smooth-scrolling sections guide visitors from About Me (including Languages: English, Spanish, German, and Hobbies: Reading books, Writing) through animated Skill cards, Education (`Matriculation / SSC — Karachi Cambridge School, 2026`), Experience (`Web Developer — Personal & Academic Projects, 2026–Present`), filterable Projects with detail modal inspection, and Coursework & Certifications.
  3. **Interactive Arcade**: Visitors switch between **Tic-Tac-Toe**, **2D Car Racing**, and **Memory Card Matching** via clean segmented tabs inside one focused glassmorphism arena. Each game runs smoothly without external APIs, persists best scores locally in browser storage, supports optional synthesized sound effects, and resets cleanly.
  4. **CV Portfolio Assistant**: A floating toggle opens a compact chat drawer where visitors click quick topic buttons (`Skills`, `Education`, `Experience`, `Projects`, `Languages`, `Contact`) or type natural questions to receive instant, accurate answers derived solely from the CV.
  5. **Direct Contact**: One-click email trigger, clipboard copy with visual confirmation toast, phone dial link, CV download, and a client-side contact form that prepares a pre-filled email draft via the visitor's default mail client (no fake server submission).
- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Minimal obsidian glassmorphism with architectural precision, generous whitespace, hairline borders, and disciplined cyan illumination reserved for active controls and focal interactions.
  - *Color Palette & Mood*:
    - **Dark Theme (default)**: Canvas `--background` `#07090D` (deep obsidian, 60%), glass surface `--surface` `rgba(14, 19, 27, 0.72)` with crisp hairline borders `#1E293B` (30%), primary accent `--primary` `#06B6D4` / `#22D3EE` (crisp cyan, 10%), primary text `#F1F5F9`, muted text `#94A3B8`.
    - **Light Theme (toggleable)**: Canvas `#F4F7FA`, surface `rgba(255, 255, 255, 0.88)`, border `rgba(15, 23, 42, 0.10)`, accessible cyan accent `#0891B2`, primary text `#0F172A`, muted text `#475569`.
  - *Typography & Hierarchy*: Display headings in **Outfit** (tight tracking, balanced wrapping), body prose in **Plus Jakarta Sans** (15–16px, relaxed line height), and **JetBrains Mono** strictly with tabular numerals (`tabular-nums`) for game scores, timers, and move counters.
  - *Component Styling & Layout*: Strict three-zone sticky header (wordmark on left, concise single-line navigation links in center, `Contact Me` primary button on right, plus responsive mobile menu drawer). Static metadata rendered as clean unboxed text with `·` separators rather than rounded pill badges. Single-elevation glass panels without nested cards or thick left accent stripes.
- **Interactive Feedback & Motion**:
  - Routine hovers, flips, and button presses settle in 150–200ms using compositor-only `transform` and `opacity` transitions.
  - Scroll-triggered section reveals degrade gracefully so all content remains accessible with reduced motion preferences enabled.
  - Subtle desktop-only custom cursor ring automatically disables on touch devices.
  - Back-to-top button fades in smoothly after scrolling past the hero, and a lightweight toast confirms actions like copying the email address.

## 3. Key Product Decisions & Trade-Offs

- **Pure HTML5, CSS3, Tailwind CSS & Vanilla JavaScript**:
  - *Chosen Approach*: Author the portfolio entirely with semantic HTML, custom CSS layered with Tailwind CSS v4 (including `@custom-variant dark`), and modular Vanilla JavaScript—no React, Angular, or backend framework.
  - *Why*: Matches your explicit technology constraint while delivering fast load times, beginner-friendly readable code, and zero unnecessary framework overhead.
  - *Alternatives Considered*: Retaining React would conflict with your stated requirement and add unneeded bundle complexity for a static portfolio.
- **Local Predefined Assistant Engine (Zero API Cost)**:
  - *Chosen Approach*: Build a keyword and intent-matching JavaScript responder backed strictly by a structured CV data object.
  - *Why*: Works instantaneously offline and online without paid keys, rate limits, or backend infrastructure, while guaranteeing answers never hallucinate unverified facts.
  - *Alternatives Considered*: Calling an external LLM API would require server-side key management and contradicts your initial-version constraint.
- **Accurate Representation of Missing CV Fields**:
  - *Chosen Approach*: Present the 4 CV courses under **Coursework & Certifications** and frame the CV's experience work plus the built-in interactive games under **Projects**, omitting invented URLs, issuers, and fake social icons.
  - *Why*: Strictly honors both your prompt rule against inventing information and your Phase 1 confirmation.
- **Client-Side Persistence Only**:
  - *Chosen Approach*: Store theme preference, sound mute state, and mini-game scores/records in `localStorage`.
  - *Why*: Keeps the site 100% static, fast, private, and free of database setup.

## 4. Technical Architecture & Data Strategy

- **Architecture & Interaction Diagram**:

```text
┌────────────────────────────────────────────────────────────────────┐
│  Semantic HTML Shell (Sticky Header · 9 Sections · Modals · SEO)   │
└──────────────┬─────────────────────────┬───────────────────────────┘
               │                         │
    ┌──────────▼──────────┐   ┌──────────▼──────────┐
    │  Styling & Theme    │   │  Static CV Asset    │
    │  Tailwind v4 + CSS  │   │  Uploaded PDF File  │
    │  Dark/Light Tokens  │   │  (Download Action)  │
    └──────────┬──────────┘   └─────────────────────┘
               │
    ┌──────────▼─────────────────────────────────────────────────────┐
    │               Vanilla JavaScript Runtime Modules               │
    │                                                                │
    │  ┌─────────────────────────┐    ┌───────────────────────────┐  │
    │  │   Portfolio Controller  │    │    Mini Games Engine      │  │
    │  │                         │    │                           │  │
    │  │ · CV Knowledge Object   │    │ · Tab State Switcher      │  │
    │  │ · Typing Headline Loop  │    │ · Tic-Tac-Toe + Smart AI  │  │
    │  │ · Ambient Particle FX   │    │ · 2D Canvas Car Racer     │  │
    │  │ · Project Filter/Modal  │    │ · 3D Flip Memory Match    │  │
    │  │ · Local AI Assistant    │    │ · Web Audio Synth FX      │  │
    │  │ · Theme & Toast Manager │    │ · Safe Loop/Timer Cleanup │  │
    │  │ · ScrollSpy & Cursor FX │    │                           │  │
    │  └────────────┬────────────┘    └─────────────┬─────────────┘  │
    └───────────────┼───────────────────────────────┼────────────────┘
                    ▼                               ▼
          ┌───────────────────────────────────────────────────┐
          │        Browser localStorage (Client Only)         │
          │  theme · soundMuted · tttScore · raceBest · mem   │
          └───────────────────────────────────────────────────┘
```

- **Data Model & State**:
  - A single structured CV data object holds Rehan Irfan's verified profile (`name`, `title`, `location`, `email`, `phone`, `summary`, `skills`, `languages`, `hobbies`, `education`, `courses`, `experience`, `projects`) so both the rendered DOM modals and the AI Assistant stay 100% consistent.
  - Persistent UI and arcade preferences are read safely with fallbacks in `localStorage`.
- **Interactive Component & State Mapping**:
  - *Loader*: Transitions cleanly from visible to removed after initial ready state without blocking content access.
  - *Navigation & Theme*: Scroll position highlights active nav links; mobile menu toggles cleanly with `aria-expanded` and Escape-to-close; theme toggle flips `.dark` on the root element and persists preference.
  - *Projects & Filter*: Segmented filter buttons (`All`, `Web Layouts`, `Interactive`) filter project cards live; clicking any card opens a keyboard-accessible modal detailing scope, tech stack, and CV source notes.
  - *Mini Games Switcher*: Only one active game loop runs at a time; switching tabs automatically pauses the Car Racing animation loop to prevent background CPU drain or stray collisions.
    - **Tic-Tac-Toe**: Tracks board array, active turn, difficulty (`Normal` / `Smart`), win-line detection, and persistent Win/Loss/Draw tally.
    - **2D Car Racing**: Manages `READY`, `PLAYING`, `PAUSED`, and `GAME_OVER` states, keyboard (`ArrowLeft`/`ArrowRight`, `A`/`D`, `Space` pause) plus mobile touch steer buttons, lane-safe obstacle spawning with increasing speed, hit detection, and best score.
    - **Memory Card Match**: Manages shuffled icon deck, flipped pair lock (preventing rapid double-click bugs), elapsed timer starting on first flip, move counter, match detection, and completion summary with best record.
  - *AI Assistant*: Input submission or quick-prompt chip click appends user message, matches intent against verified CV entries (skills, education, courses, experience, projects, languages, hobbies, contact, games), and renders structured replies with clickable section jumps where helpful.
  - *Contact Form*: Validates name, email, and message inline and launches a clean pre-filled `mailto:` link plus copy-to-clipboard fallback notice.
- **Asset & Build Integration**:
  - Your uploaded CV PDF is served directly from its existing local asset path for the **Download CV** buttons.
  - All core files stay organized as clean, beginner-friendly HTML5, CSS3/Tailwind, and modular Vanilla JS (`index.html`, `style.css`, `script.js`, `games.js`, and `assets/`).
