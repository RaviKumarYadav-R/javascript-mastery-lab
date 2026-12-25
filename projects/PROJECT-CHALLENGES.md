# 30 Vanilla JavaScript Project Challenges

A progressive, portfolio-oriented project track for the JavaScript Mastery Lab. These are **build challenges**, not reading exercises. Implement them yourself with HTML, CSS, standard JavaScript, and browser-native Web APIs.

## Scope and rules

- Use **Vanilla JavaScript only**: HTML, CSS, ECMAScript, and native browser APIs.
- No React, Vue, Angular, TypeScript, Node.js, Express, npm packages, UI frameworks, or third-party libraries.
- A project should run by opening its HTML file in a modern browser unless its specification explicitly requires a secure context or browser permission.
- Use semantic HTML, accessible labels, keyboard support, responsive layouts, and safe DOM updates.
- Use `textContent` for untrusted text. Do not insert user input with `innerHTML`.
- Keep state, business logic, persistence, and DOM rendering separated where practical.
- Every project needs a README, manual test checklist, known limitations, and screenshots or a short demo recording.

## How to complete a project

For each project:
1. Rewrite the brief as user stories and acceptance criteria.
2. Sketch the UI and identify the state the application must own.
3. Define data shapes and validation rules before coding.
4. Build the smallest working version first.
5. Add empty, loading, success, and error states where relevant.
6. Test normal, boundary, invalid, and repeated user actions.
7. Test keyboard-only use and a narrow mobile viewport.
8. Refactor duplicated logic and explain important trade-offs.
9. Record what you learned and what you would improve next.

Do not count a project as complete because the page merely looks correct. Its interactions, validation, persistence, and failure states must work.

---

# Level 1 — Beginner (Projects 01–08)

Focus: DOM selection, events, conditions, loops, functions, arrays, objects, and basic state.

## 01. Interactive Counter

**Scenario:** A dashboard widget needs a reliable counter.

**Requirements**
- Increment, decrement, and reset controls.
- Display the current value.
- Prevent values below zero; show a clear message when decrement is blocked.
- Add configurable step size (positive integer).
- Support keyboard activation through native buttons.

**Acceptance tests**
- Initial value is zero.
- Increment adds the configured step.
- Decrement never produces a negative value.
- Reset restores zero and clears status text.
- Invalid step values are rejected.

**Stretch:** Add undo for the last action and a compact action history.

## 02. Character and Word Counter

**Scenario:** A writer needs live feedback while composing a short post.

**Requirements**
- Text area with live character and word counts.
- Count words using trimmed whitespace-separated tokens.
- Show remaining characters against a configurable limit.
- Handle empty text and repeated spaces correctly.
- Display a warning when the limit is reached.

**Acceptance tests**
- Empty input has zero words.
- Leading/trailing spaces do not create extra words.
- Punctuation does not accidentally split a word.
- The remaining count never becomes misleading or negative.

**Stretch:** Add reading-time estimate and a copy button with clipboard failure feedback.

## 03. Tip and Bill Splitter

**Scenario:** Friends want to split a restaurant bill fairly.

**Requirements**
- Inputs: bill amount, tip percentage, and number of people.
- Validate finite non-negative amounts and a positive whole-number party size.
- Show tip, total, and per-person amount.
- Format currency with `Intl.NumberFormat`.
- Recalculate when inputs change.

**Acceptance tests**
- Zero tip is valid.
- Empty, negative, non-numeric, and infinite values are handled.
- Party size zero is rejected.
- Rounding is consistent and documented.

**Stretch:** Add preset tip buttons and split unevenly by custom shares.

## 04. Random Password Generator

**Scenario:** A user needs a password that follows selected rules.

**Requirements**
- Options for length, uppercase, lowercase, digits, and symbols.
- Require at least one selected character category.
- Use `crypto.getRandomValues()` rather than `Math.random()` for password selection.
- Avoid modulo bias when mapping random bytes to a character-set index.
- Display validation and clipboard-copy feedback.

**Acceptance tests**
- Length stays within documented limits.
- Every selected category appears at least once.
- No password is generated when all categories are disabled.
- Clipboard denial does not crash the app.

**Stretch:** Add passphrase mode and a clear explanation that a visual strength meter is only an estimate.

## 05. Quiz Application

**Scenario:** A learner wants a small self-test.

**Requirements**
- At least 10 authored questions stored as data objects.
- One question at a time with answer choices.
- Prevent submitting without choosing an answer.
- Show correct/incorrect feedback and explanation.
- Track score and show a final summary.
- Restart without reloading the page.

**Acceptance tests**
- Score changes only once per question.
- The correct answer is not revealed before submission.
- Restart resets index, answers, and score.
- The final question transitions to results.

**Stretch:** Add shuffled questions, shuffled choices, and a review of incorrect answers.

## 06. Expense Tracker — Local Version

**Scenario:** A person wants to record everyday spending on one device.

**Requirements**
- Add expense with description, amount, category, and date.
- List expenses and show total spending.
- Delete an expense after confirmation or with an undo option.
- Validate amount and required fields.
- Persist records in `localStorage`.
- Handle unavailable or malformed storage gracefully.

**Acceptance tests**
- Reload restores valid saved expenses.
- Invalid stored JSON does not break the UI.
- Deleting one record does not delete other records.
- User-provided descriptions render as text, not HTML.

**Stretch:** Filter by category/date and export CSV with correct quoting.

## 07. Notes App

**Scenario:** A user needs quick notes that survive a refresh.

**Requirements**
- Create, edit, search, and delete notes.
- Each note has an ID, title, body, and updated timestamp.
- Autosave after a short debounce.
- Show saved/unsaved status.
- Persist in localStorage and handle quota/storage errors.

**Acceptance tests**
- Editing a note updates its timestamp.
- Search is case-insensitive.
- Empty titles follow a documented rule.
- Refresh restores notes.
- Rapid typing does not create a save operation for every keystroke.

**Stretch:** Pin notes, sort by updated date, and add a recoverable trash area.

## 08. Rock-Paper-Scissors

**Scenario:** A user wants a simple game against the computer.

**Requirements**
- Accept one of three valid player choices.
- Generate the computer choice.
- Determine win, loss, or draw with a clear pure function.
- Track score and round history.
- Provide reset.

**Acceptance tests**
- All nine player/computer combinations produce the correct result.
- Invalid choices are rejected.
- Score updates exactly once per round.
- Reset clears score and history.

**Stretch:** Add best-of-five mode and an accessible result announcement.

---

# Level 2 — Easy to Intermediate (Projects 09–16)

Focus: modular functions, array transformations, state modelling, storage, forms, and asynchronous browser APIs.

## 09. Task Manager with Filters

**Scenario:** A student needs to organise assignments.

**Requirements**
- Add, edit, complete, and delete tasks.
- Task fields: ID, title, description, due date, priority, completed.
- Filter by all/active/completed and sort by due date or priority.
- Persist with a versioned localStorage schema.
- Separate task state transitions from DOM rendering.

**Acceptance tests**
- Editing preserves the task ID.
- Completing a task does not duplicate it.
- Filters compose correctly with sorting.
- Old or malformed saved data is handled safely.

**Stretch:** Add undo, overdue indicators, and keyboard shortcuts with discoverable help.

## 10. Product Catalogue and Search

**Scenario:** A small shop needs a client-side product browser.

**Requirements**
- Store at least 20 products as local JavaScript data.
- Search by product name.
- Filter by category and price range.
- Sort by name, price ascending, and price descending.
- Show a useful empty state.
- Render product details safely.

**Acceptance tests**
- Search is case-insensitive.
- Clearing search restores the full result set.
- Min price greater than max price is validated.
- Sorting does not mutate the original source data.

**Stretch:** Add pagination and URL query-parameter state using `URLSearchParams`.

## 11. Shopping Cart

**Scenario:** A user wants to collect products before checkout.

**Requirements**
- Add and remove products.
- Increase/decrease quantity.
- Prevent quantity below one and above available stock.
- Calculate subtotal, tax, and total using a documented rounding strategy.
- Persist cart state.
- Never trust a displayed total as proof of payment.

**Acceptance tests**
- Adding an existing product updates its quantity.
- Removing a product updates totals.
- Invalid quantity is rejected.
- Empty cart displays a clear state.
- Reload restores cart state.

**Stretch:** Add discount codes with explicit validation rules and a printable order summary.

## 12. Form Validation Playground

**Scenario:** A team wants to demonstrate robust client-side validation.

**Requirements**
- Build a registration form with name, email, password, confirm password, and terms.
- Validate on submit and provide field-level messages.
- Use native constraints where appropriate, plus custom validation.
- Associate messages with inputs using accessible attributes.
- Preserve valid entered values when another field fails.

**Acceptance tests**
- Invalid email is rejected.
- Password mismatch is identified.
- Keyboard focus moves to the first invalid field or an error summary.
- Errors clear when corrected.
- Form never claims that client-side validation guarantees server security.

**Stretch:** Add password visibility toggle and a strength explanation without sending the password anywhere.

## 13. Pomodoro Focus Timer

**Scenario:** A learner wants timed focus sessions and breaks.

**Requirements**
- Configurable focus, short-break, and long-break durations.
- Start, pause, resume, and reset.
- Display remaining time.
- Track completed focus sessions.
- Use timestamps to calculate remaining time rather than assuming each interval fires exactly on schedule.
- Clean up intervals and event listeners.

**Acceptance tests**
- Pause freezes the displayed remaining time.
- Resume continues from the remaining time.
- Reset returns to the selected session duration.
- Switching sessions clears stale timers.
- Background-tab delays do not cause accumulated timer drift.

**Stretch:** Add session history and optional browser notifications after permission is granted.

## 14. Weather Dashboard — API Edition

**Scenario:** A user wants current weather for a searched city.

**Requirements**
- Use a documented public weather API; keep API keys out of committed source code.
- Search by city and render current conditions.
- Show loading, success, empty, and error states.
- Handle network failures, invalid city responses, and rate limits.
- Prevent an older slow response from overwriting a newer search.
- Use `AbortController` to cancel superseded requests where supported.

**Acceptance tests**
- Empty city input is rejected.
- Failed requests show a useful message.
- Rapid searches do not display stale results.
- Missing optional API fields do not crash rendering.
- Units and update time are visible.

**Stretch:** Add a multi-city comparison and a small forecast view. Document API terms and limits.

## 15. Movie Search Interface

**Scenario:** A viewer wants to discover films by title.

**Requirements**
- Search a movie API or use a local mock dataset.
- Debounce input.
- Show results, loading, no-results, and error states.
- Open a detail panel with selected movie information.
- Handle missing posters and descriptions.
- Keep API credentials out of the repository.

**Acceptance tests**
- Search does not fire for every keystroke.
- A stale response cannot replace newer results.
- Detail panel shows the selected result, not the first result.
- Missing image uses a local fallback.
- Empty search returns to the initial state.

**Stretch:** Add favourites in localStorage and a shareable URL for a selected movie.

## 16. Accessible Modal and Dropdown Components

**Scenario:** A site needs reusable interaction patterns.

**Requirements**
- Implement a modal and dropdown using native DOM APIs.
- Modal opens/closes via buttons and Escape.
- Keep keyboard focus inside the modal while open and restore focus after close.
- Dropdown supports keyboard navigation and closes on outside interaction.
- Use correct accessible names and ARIA only where native semantics are insufficient.
- Avoid global event-listener leaks.

**Acceptance tests**
- Focus is restored to the opener.
- Escape closes the modal.
- Background controls are not accidentally activated while modal is open.
- Dropdown can be operated without a mouse.
- Reopening components does not multiply listeners.

**Stretch:** Add nested-dialog prevention and document a focus-management strategy.

---

# Level 3 — Advanced (Projects 17–24)

Focus: architecture, browser event models, async race conditions, data import/export, and resilient state.

## 17. Kanban Board

**Scenario:** A small team wants a local workflow board.

**Requirements**
- Columns: Backlog, In Progress, Review, Done.
- Create, edit, delete, and move cards.
- Support drag-and-drop and a keyboard-accessible move alternative.
- Persist board state with schema versioning.
- Validate imported board data.
- Make state transitions explicit and testable.

**Acceptance tests**
- Moving a card never duplicates or loses it.
- Invalid imports are rejected without replacing current data.
- Keyboard users can move a card between columns.
- Empty columns remain usable.
- Refresh restores the board.

**Stretch:** Add labels, due dates, activity history, and undo/redo.

## 18. Personal Finance Dashboard

**Scenario:** A user wants to understand income and spending trends.

**Requirements**
- Add income and expense transactions.
- Categorise transactions.
- Filter by date range and category.
- Calculate totals and monthly summaries.
- Import/export JSON with validation.
- Use `Intl.NumberFormat` and `Intl.DateTimeFormat`.
- Clearly label this as local personal tracking, not regulated financial advice or bank-connected data.

**Acceptance tests**
- Income and expense totals are not conflated.
- Date-range boundaries are defined.
- Invalid imported records do not corrupt existing state.
- Currency formatting respects selected locale/currency.
- Empty periods display zero/empty states consistently.

**Stretch:** Add recurring transaction templates and a budget-versus-actual report.

## 19. Offline Reading List (PWA)

**Scenario:** A reader wants saved articles available offline.

**Requirements**
- Add, edit, tag, search, and remove saved links.
- Validate URLs with the `URL` constructor.
- Store metadata locally.
- Add a service worker to cache the app shell.
- Explain secure-context requirements for service workers.
- Provide an offline indicator and cache-update strategy.

**Acceptance tests**
- App shell loads offline after first successful visit.
- Invalid URLs are rejected.
- Cached app version can be updated without trapping the user on stale assets.
- Link text is rendered safely.
- Unsupported browser capabilities degrade gracefully.

**Stretch:** Add export/import and a queue for retrying metadata lookups.

## 20. Real-Time Collaborative UI Simulator

**Scenario:** Practise collaborative interface state without building a server.

**Requirements**
- Simulate two participants in separate panels.
- Use `BroadcastChannel` where available to sync messages between same-origin tabs.
- Define message types and validate incoming message shape.
- Display connection/unsupported state honestly.
- Handle duplicate messages and tab closure.
- Do not describe this as secure, authenticated, or production real-time collaboration.

**Acceptance tests**
- Two same-origin tabs exchange valid messages.
- Malformed messages are ignored safely.
- Unsupported browsers show a fallback.
- Closing a tab does not crash the remaining tab.
- Message history has a documented size limit.

**Stretch:** Add optimistic updates and conflict-resolution experiments with deterministic test cases.

## 21. File Import and Export Studio

**Scenario:** A user needs to move structured data in and out of a browser app.

**Requirements**
- Import JSON using a file input and `File.text()`.
- Validate schema, field types, and record limits.
- Preview records before replacing current data.
- Export JSON and CSV.
- Correctly escape CSV commas, quotes, and newlines.
- Use object URLs and revoke them after download.

**Acceptance tests**
- Malformed JSON does not alter current data.
- Oversized imports are rejected with an explanation.
- CSV round-trips special characters correctly.
- Preview and final import use the same validated records.
- Object URLs are cleaned up.

**Stretch:** Add schema migration from version 1 to version 2.

## 22. Infinite Scroll and Accessible Pagination

**Scenario:** A catalogue contains many records.

**Requirements**
- Load records from a mock async data source or public API.
- Implement pagination and an optional `IntersectionObserver` infinite-scroll mode.
- Prevent duplicate concurrent loads.
- Provide a visible “Load more” button as a keyboard-friendly fallback.
- Handle failures and retry.
- Announce newly loaded results accessibly.

**Acceptance tests**
- One page is not appended twice.
- Loading indicator always clears after success or failure.
- Retry does not skip a page.
- The manual button works when IntersectionObserver is unavailable.
- End-of-list state is clear.

**Stretch:** Add virtualised rendering for a large local dataset and measure the trade-offs.

## 23. Custom Event-Driven Shopping Workflow

**Scenario:** Multiple UI modules need to respond to cart and checkout events.

**Requirements**
- Separate product list, cart summary, and checkout status modules.
- Use `CustomEvent` with explicit event names and detail payloads.
- Validate event payloads at module boundaries.
- Prevent accidental duplicate event subscriptions.
- Implement cleanup for listeners.
- Keep the source of truth for cart state explicit.

**Acceptance tests**
- Adding a product updates the summary once.
- Invalid event details are rejected.
- Unmounting/removing a UI module stops its listeners.
- Checkout status cannot silently mutate cart contents.
- Event flow is documented.

**Stretch:** Compare a custom event bus with direct function calls and document when each is appropriate.

## 24. Browser Performance Investigation Lab

**Scenario:** A page becomes slow as the dataset grows.

**Requirements**
- Build a page that renders a large dataset.
- Record a baseline with browser DevTools Performance and Memory panels.
- Identify unnecessary DOM updates and expensive event handlers.
- Apply event delegation, batching, and DocumentFragment where appropriate.
- Compare before/after measurements.
- Avoid claiming performance improvements without measurements.

**Acceptance tests**
- Baseline and optimised measurements use the same test data and procedure.
- No functionality is lost during optimisation.
- Listeners are not leaked after repeated interactions.
- The report explains measurement noise and browser/device limits.

**Stretch:** Compare full rendering, incremental rendering, and virtualisation.

---

# Level 4 — Master Portfolio Capstones (Projects 25–30)

Focus: end-to-end browser application design, reliability, accessibility, security boundaries, and engineering communication.

## 25. Personal Productivity Suite

**Build:** combine tasks, notes, Pomodoro timer, and daily review in one coherent application.

**Must deliver**
- A consistent navigation and responsive layout.
- Independent modules with clear ownership of state.
- Versioned local persistence and export/import.
- Search across tasks and notes.
- Empty, loading, error, and recovery states.
- Keyboard accessibility and a documented data model.

**Master criteria**
- Modules can be tested independently.
- Data migration is tested with old fixtures.
- Storage failure never silently destroys the current session.
- A technical README explains architecture and trade-offs.

## 26. Offline-First Expense Manager

**Build:** a privacy-conscious expense manager that works without a network connection.

**Must deliver**
- Transaction CRUD and categories.
- Monthly summaries and filters.
- Offline app shell with service worker.
- Local export and validated restore.
- Clear data deletion and backup behavior.
- No hidden analytics or network transmission of financial records.

**Master criteria**
- App works offline after initial installation.
- Storage limits and browser eviction are documented.
- Imported data is validated before commit.
- Privacy boundaries are explained in the README.

## 27. Browser-Based Learning Management App

**Build:** a small self-study platform with courses, lessons, quizzes, and progress.

**Must deliver**
- Course/lesson data model.
- Lesson navigation and progress tracking.
- Quiz engine with deterministic scoring.
- Resume learning after refresh.
- Search and progress summary.
- Accessible navigation and feedback.

**Master criteria**
- Content and rendering are separate.
- Quiz logic is unit-testable as pure functions.
- Progress data has a versioned schema.
- Reset/export behavior is documented.

## 28. API Explorer and Request Debugger

**Build:** a browser tool for inspecting public HTTP APIs.

**Must deliver**
- URL and method inputs.
- Editable headers and JSON request body.
- Fetch request with AbortController cancellation.
- Response status, headers, elapsed time, and formatted body.
- Network/CORS/HTTP errors distinguished where possible.
- Request history stored locally with a clear-history control.

**Master criteria**
- Sensitive headers are not persisted by default.
- Response rendering is safe.
- Request size and timeout behavior are documented.
- The UI never implies that browser CORS restrictions can be bypassed.

## 29. Accessible Component Playground

**Build:** a small documentation site demonstrating reusable vanilla components.

**Must deliver**
- Buttons, dialogs, tabs, dropdowns, accordions, tooltips, and form controls.
- Live examples and source snippets.
- Keyboard interaction for each component.
- Reduced-motion support.
- Accessible names, focus states, and semantic HTML.
- Browser support notes.

**Master criteria**
- Each component has an isolated demo and test checklist.
- No component relies on color alone to communicate state.
- Focus behavior is explicitly tested.
- Known accessibility limitations are documented rather than hidden.

## 30. Final Capstone — Vanilla JavaScript Operations Dashboard

**Scenario:** Build a realistic dashboard for a small organisation to monitor work items, team activity, and operational metrics. Use a local mock data source or a public API; no backend is required.

**Must deliver**
- Dashboard overview with meaningful metrics.
- Search, filters, sorting, and pagination.
- Detail view with URL-addressable state.
- Create/edit workflows with validation.
- Async loading, cancellation, retry, and stale-response protection.
- Local persistence for user preferences.
- Import/export with schema validation.
- Responsive, keyboard-accessible UI.
- A test plan covering pure logic, DOM behavior, and async race conditions.

**Required engineering artefacts**
- Product brief and user stories.
- Architecture and data-flow diagram.
- Data contracts and validation rules.
- Test matrix with expected results.
- Performance notes with measured evidence.
- Accessibility checklist.
- Security/privacy notes and known limitations.
- Setup guide and demo screenshots or recording.

**Final acceptance gate**
A new developer must be able to clone the repository, open the app, understand the architecture, reproduce the tests, and explain the main design decisions without asking you to fill in missing setup steps.

---

## Project completion scorecard

Score each category from 0 to 2:

| Category | 0 | 1 | 2 |
|---|---|---|---|
| Functionality | Does not work | Main path works | Requirements and edge cases work |
| Code quality | Tangled/duplicated | Some separation | Clear, maintainable modules |
| Validation | Missing | Basic | Boundary and invalid cases covered |
| Accessibility | Mouse-only | Partial keyboard support | Keyboard and semantic behavior tested |
| Reliability | Crashes easily | Common errors handled | Failure and recovery states tested |
| Documentation | Missing | Basic instructions | Reproducible setup, tests, trade-offs |

**Interpretation:** 0–5 = incomplete; 6–8 = working prototype; 9–10 = strong project; 11–12 = portfolio-ready after code review.

A high score is not proof of production readiness. Security, usability, browser compatibility, and maintainability still require review.

## Suggested study cadence

Do not try to build all 30 projects in one week. A sensible sequence is:
- Beginner: 1–2 days per project.
- Intermediate: 2–4 days per project.
- Advanced: 4–7 days per project.
- Capstones: 1–3 weeks each.

Build, test, explain, and refactor. Finishing fewer projects deeply is more valuable than collecting 30 unfinished folders.
