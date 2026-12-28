# Helper — Code Wiki

A structured technical reference for the **Helper** project: a lightweight, dependency-free static web application that teaches C programming through a gamified 13-level roadmap.

---

## 1. Project Overview

**Helper** is a client-side-only learning platform. It presents a curated C programming curriculum as a guided roadmap, tracks learner progress (XP, streaks, completed lessons), unlocks achievements, and offers per-lesson knowledge-check quizzes — all persisted in the browser via `localStorage`. There is no server, no build step, and no third-party runtime dependency.

| Item | Value |
| --- | --- |
| Type | Static multi-page website |
| Domain | C programming education / gamified learning |
| Runtime | Any modern web browser |
| Build tooling | None |
| Backend | None |
| Persistence | Browser `localStorage` |
| Entry point | `index.html` |

---

## 2. Technology Stack

- **HTML5** — page structure and semantic sectioning (13 lesson pages + 1 landing page).
- **CSS3** — single stylesheet; uses Flexbox, CSS Grid, custom properties-by-convention (no variables), gradients, media queries.
- **Vanilla JavaScript (ES5/ES6)** — all logic resides in a single shared file, `script.js`. No frameworks, no bundlers, no npm.
- **Web APIs used** — `localStorage`, `navigator.clipboard`, `document.execCommand`, `DOMContentLoaded`/`pageshow`/`storage` events.

---

## 3. Directory Structure

```
helper/
├── index.html        # Landing page: hero, features, resources, dashboard, roadmap, achievements, footer
├── lesson1.html      # Level 01 — Introduction to C
├── lesson2.html      # Level 02 — Installation & First Program
├── lesson3.html      # Level 03 — Variables & Data Types
├── lesson4.html      # Level 04 — Input, Output & Operators
├── lesson5.html      # Level 05 — Conditional Statements
├── lesson6.html      # Level 06 — Loops
├── lesson7.html      # Level 07 — Functions
├── lesson8.html      # Level 08 — Arrays & Strings
├── lesson9.html      # Level 09 — Pointers
├── lesson10.html     # Level 10 — Structures & Unions
├── lesson11.html     # Level 11 — Dynamic Memory
├── lesson12.html     # Level 12 — File Handling
├── lesson13.html     # Level 13 — Projects & Challenges
├── script.js         # Shared application logic (dashboard, roadmap, achievements, quizzes, lesson completion)
└── style.css         # Single global stylesheet for all pages
```

---

## 4. Overall Architecture

The application follows a **shared-script / multi-page** architecture. Every page loads the same two assets (`style.css`, `script.js`), and a single JavaScript file adapts its behavior to whichever page it is running on by inspecting the DOM and the `<body>` attributes.

```mermaid
flowchart TD
    subgraph Pages
        IDX[index.html<br/>Landing + Dashboard + Roadmap]
        LES[lesson1..13.html<br/>Lesson content + Quiz]
    end

    IDX --> CSS[style.css<br/>Global styling]
    LES --> CSS
    IDX --> JS[script.js<br/>Shared logic]
    LES --> JS

    JS --> LS[(localStorage<br/>progress, XP, streak, achievements)]
    JS --> DOM[DOM: badges, quiz, buttons, progress bar]
```

### Layered responsibilities

| Layer | Artifact | Responsibility |
| --- | --- | --- |
| Presentation | `index.html`, `lesson*.html` | Static markup, semantic sections, per-page metadata via `data-lesson-key`. |
| Styling | `style.css` | Visual design system: colors, layout, responsive rules, state styles (`.completed`, `.unlocked`, `.correct`, `.wrong`). |
| Behavior | `script.js` | Reads/writes progress state, renders dynamic UI (quizzes, badges, dashboard), handles user actions. |
| Persistence | `localStorage` | Stores all learner state client-side; survives reloads and page navigation. |

---

## 5. Module Responsibilities

### 5.1 `index.html` — Application Shell / Dashboard

The landing page is the single page that hosts most of the app's sections:

- **Navbar** — anchor links to `#home`, `#dashboard`, `#roadmap`, `#resources`.
- **Hero** (`#home`) — marketing copy and CTAs linking to the roadmap.
- **Features** (`#features`) — three static feature cards.
- **Resources** (`#resources`) — curated external C resources (Programiz, learn-c.org, freeCodeCamp).
- **Dashboard** (`#dashboard`) — live stat cards populated by JavaScript:
  - `#streak-count`, `#xp-count`, `#lessons-count`
  - Daily goal block with `#daily-goal-text` and `#continue-button`
  - Progress bar (`#progress-fill`, `#progress-text`) and `#reset-progress-button`
- **Roadmap** (`#roadmap`) — 13 `.roadmap-card.roadmap-link` anchors to each lesson; JS adds completion badges.
- **Gamification** — four achievement cards keyed `ach-first-step`, `ach-streak-3`, `ach-xp-250`, `ach-graduate`.
- **Footer** — navigation and copyright.

### 5.2 `lesson1.html` … `lesson13.html` — Lesson Pages

Every lesson page shares an identical structural template (verified across all 13 files):

- `<body data-lesson-key="…">` — the critical hook; maps the page to a persistence key (`firstLessonCompleted`, `lesson2Completed`, … `lesson13Completed`).
- A lesson content block (`.lesson-card`) with headings, prose, `<pre><code>` snippets, and a "practice challenge" link.
- A quiz container: `<div class="quiz-card" id="quiz-container">` — populated dynamically by `renderQuiz()`.
- A completion control: `<button id="complete-button" onclick="completeLesson()">`.
- A feedback element: `<p id="completion-message">`.
- Navigation: `.lesson-actions` with Previous / Next level links.

Because the pages are pure markup, all interactivity is injected by `script.js`.

### 5.3 `script.js` — Shared Application Logic

The heart of the application. Organized into three conceptual parts:

1. **Configuration / data constants**
2. **State & persistence helpers** (reading/writing `localStorage`)
3. **UI rendering & event handling functions**

### 5.4 `style.css` — Global Style System

A single stylesheet split by commented sections: Navigation, Hero, Features, Roadmap, Gamification, Footer, Responsive (≤768px), Resources, Dashboard, Lesson pages, Progress/Badges/Copy, and Multi-question Quiz. Notable state classes:

- `.roadmap-card.completed`, `.completed-badge`
- `.game-card.unlocked`, `.achievement-status`
- `.quiz-card button.correct` / `.wrong`
- `.quiz-score`, `.quiz-score.complete`
- `.copy-code-btn`, `.copy-code-btn.copied`

---

## 6. Key Constants & Data Structures (`script.js`)

| Symbol | Type | Purpose |
| --- | --- | --- |
| `XP_PER_LESSON` | `number` (`50`) | XP awarded for completing a lesson. |
| `LESSON_KEYS` | `string[]` (13 entries) | Ordered `localStorage` keys, one per lesson; index order defines roadmap/level order. |
| `LESSON_QUIZZES` | `object` | Map of `lessonKey → question[]`. Each question: `{ q, options[], answer, explanation }`. |

**localStorage schema** (all keys are strings; booleans stored as `"true"`):

| Key | Meaning |
| --- | --- |
| `firstLessonCompleted`, `lesson2Completed` … `lesson13Completed` | `"true"` when the lesson is complete. |
| `totalXP` | Accumulated XP across lessons. |
| `completedLessons` | Cached count of completed lessons. |
| `courseProgress` | Cached completion percentage. |
| `currentStreak` | Consecutive-day learning streak. |
| `lastCompletedDate` | `YYYY-MM-DD` of last completion (used for streak logic). |

---

## 7. Key Functions (`script.js`)

### State & persistence helpers

| Function | Description |
| --- | --- |
| `getCompletedCount()` | Counts lesson keys whose value is `"true"`. |
| `getLocalDateString(date)` | Formats a `Date` as `YYYY-MM-DD` via `en-CA` locale (local, not UTC). |
| `getNormalizedLastDate()` | Reads `lastCompletedDate`, normalizing any legacy format to `YYYY-MM-DD`; returns `null` if absent/invalid. |
| `updateStreak()` | Increments the streak if the previous activity was yesterday; resets to `1` if skipped; no-op if already completed today. |
| `resetProgress()` | Prompts for confirmation, then clears **all** progress keys and re-renders the dashboard. |

### Dashboard & gamification rendering

| Function | Description |
| --- | --- |
| `updateDashboard()` | Master render: computes XP/count/progress/streak, writes caches to `localStorage`, updates all stat elements, then calls the badge, achievement, and continue-button updaters. |
| `updateRoadmapBadges()` | Scans `.roadmap-card[href]`, parses the lesson number from `lessonN.html`, and toggles `.completed` + inserts/removes a `.completed-badge`. |
| `updateAchievementCard(id, unlocked, text)` | Toggles `.unlocked` on a card and updates its status label and description. |
| `updateAchievements(completedLessons, currentStreak, totalXP)` | Evaluates the four achievements: First Step (≥1 lesson), 3-Day Streak (≥3), XP Collector (≥250 XP), C Graduate (all 13 lessons). |
| `updateContinueButton(completedLessons)` | Finds the first incomplete level, sets `#continue-button` href/label ("Start"/"Continue Level NN"), and updates the daily-goal text. |

### Quiz, code-copy, and lesson completion

| Function | Description |
| --- | --- |
| `renderQuiz()` | Reads `document.body.dataset.lessonKey`, looks up `LESSON_QUIZZES`, and builds the multi-question quiz UI (score badge, per-question options, feedback). Guards against double-render via `container.dataset.rendered`. |
| `copyTextWithFallback(text)` | Uses `navigator.clipboard.writeText`, falling back to `fallbackCopy` on failure. |
| `fallbackCopy(text)` | Creates a hidden `<textarea>` and uses `document.execCommand("copy")`. |
| `addCopyCodeButtons()` | Wraps every `.lesson-card pre` in a `.code-block` and injects a "Copy" button with success feedback. |
| `markButtonCompleted()` | Disables the complete button and shows the "already complete" message. |
| `completeLesson()` | The core mutation: awards XP, sets the lesson key, updates the streak, recomputes and caches progress, then disables the button and shows the success message. Guarded against re-completion. |

### Bootstrap

| Function / Listener | Description |
| --- | --- |
| `initPage()` | Entry point bound to `DOMContentLoaded` **and** `pageshow`: runs `updateDashboard()`, `addCopyCodeButtons()`, `renderQuiz()`, binds `#reset-progress-button` once, and marks the lesson complete if already done. |
| `window.addEventListener("storage", updateDashboard)` | Cross-tab sync — re-renders the dashboard when `localStorage` changes in another tab. |

---

## 8. Dependency Relationships

The project has **no external dependencies**. Internal coupling is:

```mermaid
flowchart LR
    INDEX[index.html] --> SC[script.js]
    LESSON[lesson N.html] --> SC
    INDEX --> CSS[style.css]
    LESSON --> CSS

    SC --> C1[LESSON_KEYS]
    SC --> C2[LESSON_QUIZZES]
    SC --> C3[XP_PER_LESSON]
    SC --> LS[(localStorage)]

    INIT[initPage] --> UD[updateDashboard]
    UD --> GCN[getCompletedCount]
    UD --> UCB[updateContinueButton]
    UD --> URB[updateRoadmapBadges]
    UD --> UA[updateAchievements]
    UD --> CST[updateStreak]

    RQ[renderQuiz] --> C2
    CL[completeLesson] --> CST
    CL --> GCN
    CL --> LS
```

**Coupling contracts to be aware of when editing:**

- The **`data-lesson-key` attribute** on `<body>` must match a key in both `LESSON_KEYS` and `LESSON_QUIZZES`.
- **Roadmap links** must follow the pattern `lessonN.html` so `updateRoadmapBadges()` can derive the key via regex `/^lesson(\d+)\.html$/`.
- **DOM IDs** (`streak-count`, `xp-count`, `lessons-count`, `progress-fill`, `progress-text`, `continue-button`, `daily-goal-text`, `reset-progress-button`, `quiz-container`, `complete-button`, `completion-message`, `ach-*-status`, `ach-*-text`) are referenced by `script.js`; renaming them breaks rendering.
- `completeLesson()` is invoked via inline `onclick`, so it must remain a **global** function.

---

## 9. Data Flow

**On page load (`initPage`)**

1. `updateDashboard()` reads `localStorage` → computes derived stats → writes cached values → paints the dashboard, roadmap badges, achievements, and continue button.
2. `addCopyCodeButtons()` enhances lesson code blocks.
3. `renderQuiz()` builds the quiz for the current lesson (lesson pages only).
4. If the lesson is already complete, the button is pre-disabled.

**On lesson completion (`completeLesson`)**

1. Guard: exit if already `"true"`.
2. `totalXP += 50`; set the lesson key to `"true"`.
3. `updateStreak()` evaluates `lastCompletedDate` vs. today/yesterday.
4. Recompute `completedLessons` and `courseProgress`.
5. Show success message; disable the button.

The dashboard reflects these changes on the next visit (or immediately if the same page hosts both, via re-render).

---

## 10. Running the Project

No installation, build, or server is required.

**Option A — Direct file open**
Open `index.html` in any modern browser (double-click, or drag into a browser window). All navigation uses relative links, so it works from the filesystem (`file://`).

**Option B — Local static server (recommended)**
Some browser features (e.g. `navigator.clipboard`) behave more predictably over HTTP. From the project directory:

```powershell
# Python 3
python -m http.server 8000

# or Node.js
npx serve .
```

Then visit `http://localhost:8000/`.

**Notes**
- Progress is stored per-browser/profile under `localStorage` and is **not** synced across devices.
- Clearing browser data or clicking **Reset Progress** on the dashboard wipes all XP, streaks, and completions.

---

## 11. Extension Guide

| Goal | Where to change |
| --- | --- |
| Add a new lesson | Create `lesson14.html` (copy an existing lesson template, set `data-lesson-key="lesson14Completed"`), add `"lesson14Completed"` to `LESSON_KEYS`, add a `lesson14Completed` entry to `LESSON_QUIZZES`, and add a `.roadmap-card` link in `index.html`. |
| Tune XP reward | Change `XP_PER_LESSON` in `script.js`. |
| Add/adjust achievements | Extend `updateAchievements()` and add matching cards + IDs in `index.html`. |
| Adjust thresholds | XP (250) and streak (3) thresholds are hard-coded in `updateAchievements()`. |
| Restyle | Edit `style.css`; state classes are already defined for completed/unlocked/correct states. |

---

*Generated Code Wiki for the Helper project. All references are to files in this repository.*
