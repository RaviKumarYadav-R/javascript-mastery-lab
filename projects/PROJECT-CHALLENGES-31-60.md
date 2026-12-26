# Vanilla JavaScript Project Challenges 31–60

This is the second project volume in JavaScript Mastery Lab. It adds 30 new build briefs (Projects 31–60) with implementation guidance, suggested data models, acceptance tests, and extension work. These projects are intentionally different from the first volume: they emphasise algorithms, browser APIs, UI state, accessibility, data handling, and engineering decisions.

## Shared engineering rules

- Use HTML, CSS, standard JavaScript, and browser-native APIs only.
- No frontend frameworks, TypeScript, Node.js, npm packages, or third-party libraries.
- Use semantic HTML, keyboard-operable controls, visible focus, and responsive layouts.
- Treat all user-entered and imported content as untrusted. Prefer `textContent`; avoid injecting it as HTML.
- Separate pure logic from DOM code. A function that calculates a result should be testable without opening the page.
- Document assumptions, limitations, test cases, and browser requirements.
- Do not claim that a local-only prototype provides authentication, secure multi-user collaboration, payment processing, or server-side validation.

## How to work through each brief

For each project, create a short product brief, sketch the interface, define the data model, implement a minimum working flow, add validation and failure states, then test keyboard and mobile use. Do not begin with animations or visual polish. Correct state transitions and reliable behavior come first.

---

# Level 1 — Beginner projects (31–38)

## 31. Digital Clock and World Time Board

**What you are building:** A clock that displays the current local time and lets the user add clocks for selected time zones.

**Why it matters:** This teaches date/time formatting, interval lifecycle, and the difference between an instant in time and its presentation in a time zone.

**Core requirements**
- Display local time, date, and weekday.
- Let users add/remove named time-zone clocks using valid IANA time-zone identifiers.
- Format values with `Intl.DateTimeFormat`; do not manually add fixed UTC offsets.
- Update the display without creating a new interval on every render.
- Show a clear error for an invalid time-zone identifier.
- Provide 12-hour/24-hour preference.

**Suggested data model**
```js
const clock = {
  id: "clock-1",
  label: "Tokyo",
  timeZone: "Asia/Tokyo"
};
```

**Build steps**
1. Render one local clock from the current date.
2. Add a reusable formatter function that accepts a time zone.
3. Add and remove clocks from an in-memory array.
4. Add a single update loop and clean it up when the page is no longer active.
5. Persist clock preferences, not a stale copy of the current time.

**Acceptance tests**
- Local clock updates once per second.
- Adding the same time zone twice follows a documented duplicate rule.
- Invalid time zones do not break other clocks.
- Switching 12/24-hour mode updates all displays.
- The app does not create multiple intervals after repeated interactions.

**Stretch:** Add a meeting-time comparison panel and clearly label daylight-saving changes.

## 32. Date Difference and Age Calculator

**What you are building:** A calculator that reports the calendar difference between two dates.

**Why it matters:** Calendar arithmetic is not the same as subtracting milliseconds and dividing by 86,400,000. Months have different lengths and daylight-saving transitions affect elapsed hours.

**Core requirements**
- Accept a birth date or arbitrary start/end dates.
- Validate date inputs and reject impossible dates.
- Show years, months, and days using a documented calendar algorithm.
- Show total elapsed days separately.
- Explain whether the end date is inclusive or exclusive.
- Handle future birth dates and reversed date ranges explicitly.

**Build steps**
1. Parse date-only values carefully; avoid accidental local/UTC shifts.
2. Normalize calendar components.
3. Implement and unit-test the calendar difference function.
4. Render results only after validation.
5. Add examples for leap day and month-end dates.

**Acceptance tests**
- Same date produces zero difference.
- A reversed range is rejected or swapped according to a stated rule.
- Leap-day inputs have a documented policy.
- Invalid dates show field-level feedback.
- Calendar years/months are not inferred by dividing milliseconds.

**Stretch:** Add a countdown to the next birthday and explain how Feb 29 birthdays are handled in non-leap years.

## 33. Colour Palette Generator

**What you are building:** A small design tool that creates and saves colour palettes.

**Why it matters:** This practises arrays, random selection, validation, clipboard APIs, and accessible colour presentation.

**Core requirements**
- Generate palettes with a selectable number of colours.
- Display HEX, RGB, and HSL representations.
- Allow locking individual colours while regenerating the rest.
- Copy a colour value and show success/failure feedback.
- Save named palettes in localStorage.
- Display a readable foreground text colour or contrast warning.

**Build steps**
1. Write pure conversion functions for HEX/RGB/HSL.
2. Write a palette generator that respects locked entries.
3. Render swatches with text labels and keyboard-accessible copy controls.
4. Add save, rename, and delete operations.
5. Test conversion edge cases such as black, white, and shorthand HEX.

**Acceptance tests**
- Every generated HEX value is valid.
- Locked colours remain unchanged.
- Copy failure is communicated.
- Saved palettes survive refresh.
- Text labels remain readable and are not conveyed by colour alone.

**Stretch:** Add WCAG contrast-ratio calculation and palette export as CSS custom properties.

## 34. Unit Converter

**What you are building:** A converter for common length, mass, temperature, and volume units.

**Why it matters:** This teaches mapping-based design, numerical precision, validation, and avoiding duplicated conditional logic.

**Core requirements**
- Choose a conversion category and source/target units.
- Support length, mass, volume, and temperature.
- Keep conversion rules in a data structure or dedicated functions.
- Handle temperature with formula-based conversion, not a simple multiplier.
- Show a sensible precision policy.
- Reject non-finite input and unsupported unit combinations.

**Suggested architecture**
- `conversionRegistry`: categories and supported units.
- `convert(value, from, to)`: pure conversion function.
- UI layer: reads inputs and displays formatted output.

**Acceptance tests**
- Converting a value to the same unit returns the same value.
- Celsius to Fahrenheit and back returns the original value within tolerance.
- Zero and negative values are handled where physically meaningful.
- Unknown units are rejected.
- Rounding does not alter the internal conversion result.

**Stretch:** Add currency conversion using manually entered rates, with a prominent note that rates are user-supplied and not live.

## 35. Keyboard Shortcut Trainer

**What you are building:** A practice page that teaches a set of keyboard shortcuts.

**Why it matters:** This introduces keyboard events, event propagation, focus management, and accessibility considerations.

**Core requirements**
- Display a set of shortcut cards grouped by topic.
- Let users practise a shortcut and show whether the key combination matches.
- Ignore shortcuts while the user is typing in an input or textarea unless the exercise explicitly requires it.
- Provide a skip and retry action.
- Track correct answers and attempts.
- Allow users to use the app without a mouse.

**Acceptance tests**
- Modifier keys are distinguished correctly.
- Key order does not affect a simultaneous shortcut.
- Typing in a text field does not trigger unrelated global shortcuts.
- Skip does not increase the correct count.
- Focus remains visible and predictable.

**Stretch:** Add custom shortcut sets and a timed practice mode.

## 36. Image Gallery with Filters

**What you are building:** A gallery using a local list of image URLs and metadata.

**Why it matters:** This practises data-driven rendering, filtering, event delegation, and image loading states.

**Core requirements**
- Render image cards with title, category, and alternative text.
- Filter by category and search by title.
- Show a loading placeholder and broken-image fallback.
- Open a larger detail view with title and description.
- Support keyboard opening and closing of the detail view.
- Do not copy image descriptions into alt text if they do not describe the image.

**Acceptance tests**
- Filters can be combined.
- Empty results show a useful message.
- Broken images do not collapse the layout.
- Every meaningful image has useful alternative text.
- Detail view closes with Escape and restores focus.

**Stretch:** Add lazy loading and a responsive grid with a no-JavaScript fallback message.

## 37. Flashcard Learning App

**What you are building:** A flashcard app for learning concepts through active recall.

**Why it matters:** This gives practice with object modelling, state transitions, randomisation, and local persistence.

**Core requirements**
- Create decks and cards with front/back content.
- Flip a card without losing the current deck position.
- Mark a card as “Again”, “Hard”, or “Known”.
- Track review counts per card.
- Save decks and progress locally.
- Import/export a deck as validated JSON.

**Suggested card model**
```js
{
  id: "card-01",
  front: "What does Array.map return?",
  back: "A new array containing mapped results.",
  reviews: 0,
  status: "new"
}
```

**Acceptance tests**
- Flipping does not advance the card.
- Marking a card advances exactly once.
- Empty decks show a useful state.
- Import rejects malformed card records.
- Refresh restores progress.

**Stretch:** Add a simple spaced-review schedule and explain that it is a learning aid, not a scientifically calibrated algorithm.

## 38. Browser Drawing Pad

**What you are building:** A simple drawing surface using the Canvas 2D API.

**Why it matters:** This introduces pointer events, canvas coordinates, drawing state, and device-pixel-ratio handling.

**Core requirements**
- Draw with mouse, touch, and pen using Pointer Events.
- Choose stroke colour and width.
- Clear the canvas with confirmation or undo.
- Export the drawing as an image using canvas export APIs.
- Handle resizing without stretching the drawing unexpectedly.
- Provide a short instruction for users whose browser blocks file downloads.

**Acceptance tests**
- Drawing works with pointer input.
- Pointer release outside the canvas ends the stroke.
- Changing brush settings affects new strokes only.
- Clear resets the canvas.
- Export produces a valid image.

**Stretch:** Add undo/redo using stored stroke data rather than attempting to reverse pixels.

---

# Level 2 — Intermediate projects (39–46)

## 39. Recipe Finder and Meal Planner

**What you are building:** A local recipe catalogue with search and a weekly meal plan.

**Why it matters:** This combines data filtering, nested arrays, date handling, and multi-view state.

**Core requirements**
- Store at least 15 recipes as JavaScript objects.
- Search recipe names and ingredients.
- Filter by meal type and preparation time.
- Add recipes to a seven-day meal plan.
- Generate a combined shopping list from selected recipes.
- Handle duplicate ingredients using a documented normalisation rule.

**Suggested recipe shape**
```js
{
  id: "recipe-1",
  title: "Vegetable pulao",
  mealType: "lunch",
  minutes: 35,
  servings: 2,
  ingredients: [{ name: "rice", quantity: 200, unit: "g" }]
}
```

**Acceptance tests**
- Search matches ingredients as well as titles.
- Adding a recipe to a day does not erase other days.
- Shopping list quantities scale when serving count changes.
- Similar ingredient names are not merged incorrectly without a rule.
- Empty meal plans render correctly.

**Stretch:** Add recipe scaling and a printable shopping list.

## 40. Job Application Tracker

**What you are building:** A private local tracker for applications and follow-up dates.

**Why it matters:** This is a realistic CRUD application with status workflows, date sorting, and data export.

**Core requirements**
- Add company, role, application date, status, contact, and notes.
- Statuses: saved, applied, assessment, interview, offer, rejected, withdrawn.
- Filter and sort applications.
- Add a follow-up date and highlight overdue follow-ups.
- Search by company and role.
- Export and import validated JSON or CSV.

**Acceptance tests**
- Status changes are reflected consistently in counts and filters.
- Invalid dates are rejected.
- Notes are rendered safely.
- Import preview is shown before replacing existing records.
- Export includes all documented fields.

**Stretch:** Add a timeline view and a dashboard showing conversion rates. Do not imply that the app submits applications.

## 41. Habit Tracker with Streak Rules

**What you are building:** A habit tracker with daily check-ins and calendar history.

**Why it matters:** This teaches date-only modelling, state aggregation, and edge cases in streak calculations.

**Core requirements**
- Create habits with a name and schedule.
- Mark a habit complete for a date.
- Display a monthly calendar.
- Calculate current and longest streaks.
- Allow a missed day to remain missed; do not silently rewrite history.
- Persist data with a schema version.

**Acceptance tests**
- A habit cannot be completed twice for the same date.
- Streak calculation respects the habit schedule.
- Time-zone changes do not unexpectedly shift date-only records.
- Deleting a habit follows a clear history-retention rule.
- Empty history displays correctly.

**Stretch:** Add weekly goals and a CSV export of check-ins.

## 42. Bookmark Manager

**What you are building:** A bookmark organiser with folders, tags, and search.

**Why it matters:** This practises URL parsing, validation, nested data, and import/export.

**Core requirements**
- Add bookmarks with title, URL, folder, and tags.
- Validate URL syntax with the `URL` constructor.
- Search title, hostname, and tags.
- Edit and delete bookmarks.
- Import/export JSON with schema validation.
- Clearly warn that validating a URL does not prove the destination is safe.

**Acceptance tests**
- Malformed URLs are rejected.
- Duplicate handling is documented.
- Search ignores case.
- Imported records cannot inject HTML.
- Deleting a folder follows a documented child-bookmark policy.

**Stretch:** Add a “recently added” view and detect exact duplicate URLs.

## 43. Multi-Step Checkout Form Simulator

**What you are building:** A checkout-style form flow using fake data only.

**Why it matters:** This teaches state persistence across steps, validation boundaries, and summary generation.

**Core requirements**
- Steps: contact, delivery details, review.
- Validate each step before proceeding.
- Preserve entered data when navigating backward.
- Show a review summary before final confirmation.
- Do not collect or store real payment-card data.
- Clearly label the final action as a simulated order.

**Acceptance tests**
- Invalid fields block progression.
- Going back preserves valid values.
- Review summary reflects the latest values.
- Refresh behavior is explicitly defined.
- No real payment is attempted or implied.

**Stretch:** Add a progress indicator and accessible error summary.

## 44. Audio Playlist Player

**What you are building:** A local audio player using the browser's HTMLMediaElement API.

**Why it matters:** This covers media events, asynchronous loading, playback restrictions, and resource handling.

**Core requirements**
- Load a list of user-selected local audio files.
- Play, pause, seek, and skip tracks.
- Display current time and duration when available.
- Handle unsupported formats and media errors.
- Update the UI from media events rather than assuming a play request succeeded.
- Do not autoplay audio without a user gesture.

**Acceptance tests**
- Play/pause state matches the media element.
- Seeking is bounded by duration when duration is known.
- Track changes reset or update progress correctly.
- Invalid files show an error.
- Revoked object URLs are not reused.

**Stretch:** Add shuffle, repeat, and a keyboard-accessible queue.

## 45. Drag-and-Drop File Inspector

**What you are building:** A browser tool that inspects user-selected files locally.

**Why it matters:** This teaches File, Blob, drag events, object URLs, and privacy-conscious browser design.

**Core requirements**
- Accept files through an input and drag-and-drop.
- Show name, size, MIME type, and last-modified date.
- Preview supported image files.
- Set a maximum file size and show a clear rejection reason.
- Do not upload files anywhere.
- Revoke object URLs when previews are removed.

**Acceptance tests**
- Dropping unsupported files does not crash the page.
- File size is formatted correctly.
- Preview URLs are cleaned up.
- The app never claims MIME type alone proves file safety.
- Keyboard users can use the file picker.

**Stretch:** Add text-file preview with a safe size limit and line count.

## 46. Searchable Data Table

**What you are building:** A reusable table for sorting, filtering, and paginating structured records.

**Why it matters:** This is a practical exercise in pure array transformations, stable sorting, accessibility, and rendering performance.

**Core requirements**
- Load at least 500 mock records.
- Search across selected fields.
- Sort columns ascending/descending.
- Filter by a category.
- Paginate results and display total count.
- Keep sort/filter/page state explicit.

**Acceptance tests**
- Sorting does not mutate source data.
- Changing a filter resets pagination to a valid page.
- Empty search results are handled.
- Column headers communicate sort state accessibly.
- Page size and boundary behavior are correct.

**Stretch:** Add column visibility and compare pagination with virtual scrolling.

---

# Level 3 — Advanced projects (47–54)

## 47. Undo/Redo Text Editor

**What you are building:** A lightweight text editor with undo and redo controls.

**Why it matters:** This introduces state snapshots, command history, memory trade-offs, and keyboard shortcuts.

**Core requirements**
- Edit text in a textarea or contenteditable region; prefer textarea for predictable plain-text behavior.
- Track history snapshots.
- Support undo and redo buttons plus Ctrl/Cmd+Z and Ctrl/Cmd+Y where appropriate.
- Group rapid keystrokes into sensible history entries.
- Limit history size.
- Clear redo history when a new edit follows undo.

**Acceptance tests**
- Undo restores the previous text.
- Redo reapplies the reverted edit.
- A new edit after undo clears the redo branch.
- History limit is enforced.
- Shortcuts do not interfere with browser behavior in unrelated controls.

**Stretch:** Add selection/caret restoration and document the complexity of snapshot storage.

## 48. Browser-Based Markdown Previewer

**What you are building:** A live editor and preview for a deliberately small Markdown subset.

**Why it matters:** This teaches parsing, escaping, safe rendering, and the difference between text and markup.

**Core requirements**
- Support headings, paragraphs, emphasis, inline code, and unordered lists.
- Show live preview.
- Escape raw HTML and never execute user-provided markup.
- Document unsupported syntax.
- Add sample content and reset.
- Save drafts locally.

**Acceptance tests**
- Raw script tags are displayed as text or safely neutralised.
- Nested/invalid syntax does not crash the parser.
- Empty input displays an empty state.
- Preview updates without losing editor focus.
- Supported syntax is documented.

**Stretch:** Add fenced code blocks with safe text rendering and a downloadable plain-text source.

## 49. Network Status and Request Monitor

**What you are building:** A dashboard that demonstrates browser connectivity signals and request outcomes.

**Why it matters:** It teaches event listeners, Fetch, timing, and the limitations of navigator.onLine.

**Core requirements**
- Display `online` and `offline` events.
- Explain that navigator.onLine is only a hint, not proof of internet access.
- Let the user run a request to a configurable public endpoint.
- Measure request duration with performance timing.
- Abort a request on demand.
- Distinguish network failure from HTTP error responses where possible.

**Acceptance tests**
- Online/offline events update the indicator.
- HTTP 404 is not mislabelled as a successful response.
- Abort is handled without an unhandled rejection.
- Failed requests show retry guidance.
- No claim is made that one endpoint tests all internet connectivity.

**Stretch:** Add a small request history and export diagnostic results with sensitive data excluded.

## 50. URL State and Shareable Filter Dashboard

**What you are building:** A data dashboard whose filters and selected view are reflected in the URL.

**Why it matters:** This practises URLSearchParams, history state, navigation, and state serialisation.

**Core requirements**
- Build a local dataset with search, category, sort, and page filters.
- Encode shareable filter state in query parameters.
- Restore state when a URL is opened directly.
- Use pushState or replaceState intentionally.
- Handle invalid or missing query values.
- Keep private information out of URLs.

**Acceptance tests**
- Reload preserves shareable filters.
- Back/forward navigation restores the previous view.
- Invalid query parameters fall back safely.
- Encoding and decoding are reversible for supported values.
- URL updates do not create a history entry for every keystroke unless intended.

**Stretch:** Add deep links to individual records using stable IDs.

## 51. Web Worker Data Processor

**What you are building:** A page that processes a large dataset in a Web Worker so the UI remains responsive.

**Why it matters:** This introduces worker messaging, structured cloning, cancellation design, and main-thread performance.

**Core requirements**
- Generate or load a large numeric dataset.
- Process it in a worker (for example, calculate statistics or filter records).
- Show progress messages.
- Keep DOM updates on the main thread.
- Handle worker errors and termination.
- Provide a synchronous small-data fallback.

**Acceptance tests**
- Worker messages have a documented shape.
- Invalid messages are ignored or reported safely.
- The UI remains interactive during processing.
- Worker termination prevents further updates.
- The fallback produces the same result for the same input.

**Stretch:** Compare transferables with structured cloning for suitable binary data.

## 52. IndexedDB Offline Catalogue

**What you are building:** A local catalogue backed by IndexedDB rather than localStorage.

**Why it matters:** This teaches asynchronous database transactions, object stores, indexes, and schema upgrades in the browser.

**Core requirements**
- Create an IndexedDB database with a versioned schema.
- Add, read, update, and delete catalogue records.
- Add an index for a searchable field.
- Handle blocked upgrades and transaction errors.
- Display loading and error states.
- Include a clear local-data reset action.

**Acceptance tests**
- Data survives reload.
- Upgrade logic preserves compatible old records.
- Transaction failures are surfaced.
- The UI does not report success before a transaction completes.
- Unsupported/private browsing behavior is handled gracefully.

**Stretch:** Add a migration test fixture and a paginated cursor query.

## 53. Notification and Reminder Centre

**What you are building:** A reminder interface using browser notification capabilities when available.

**Why it matters:** This teaches permissions, feature detection, timers, and honest UX around browser limitations.

**Core requirements**
- Create and manage local reminders.
- Request notification permission only after a user action.
- Detect unsupported APIs and denied permission.
- Show in-page reminders as a fallback while the page is open.
- Explain that ordinary page timers cannot guarantee delivery when the browser is closed.
- Allow reminders to be snoozed or dismissed.

**Acceptance tests**
- No permission prompt appears on initial page load.
- Denied permission does not break in-page reminders.
- Dismissing a reminder prevents repeated alerts in the current session.
- Past reminder dates are handled by a clear rule.
- The UI never promises background delivery without a supported mechanism.

**Stretch:** Explore service-worker notifications and document the secure-context and browser-support requirements.

## 54. Accessible Data Visualisation Dashboard

**What you are building:** A dashboard that renders charts from a dataset using SVG or Canvas without a charting library.

**Why it matters:** This develops coordinate mapping, scales, data validation, and accessible alternatives.

**Core requirements**
- Render at least one bar chart and one line chart.
- Write scale functions separately from drawing code.
- Handle negative, zero, and missing values.
- Add labels, units, and a text/table alternative.
- Resize responsively.
- Avoid relying on colour alone to distinguish series.

**Acceptance tests**
- Chart geometry is correct for known sample data.
- Empty and invalid datasets show a useful message.
- Resizing redraws without duplicating elements.
- Screen-reader users can access an equivalent data table or summary.
- Axis labels and units are clear.

**Stretch:** Add tooltips with keyboard-accessible data inspection and an SVG export option.

---

# Level 4 — Master capstones (55–60)

## 55. Personal Knowledge Base

**What you are building:** A local-first knowledge base for notes, links, tags, and cross-references.

**Problem to solve:** Notes become hard to retrieve when they are scattered across files and apps.

**Core requirements**
- Create, edit, archive, and delete notes.
- Support tags and links between notes.
- Search titles and note bodies.
- Provide backlinks for linked notes.
- Persist in IndexedDB with a versioned schema.
- Export a full backup and validate it before restore.
- Provide keyboard navigation and useful empty states.

**Architecture guidance**
- Data layer: IndexedDB operations and migrations.
- Domain layer: note validation, tag operations, link graph.
- UI layer: list, editor, search, and backlinks.
- Import/export layer: schema validation and backup versioning.

**Acceptance tests**
- Deleting a note handles inbound links according to a documented policy.
- Search results identify matching notes.
- Invalid backup files never overwrite current data.
- Schema upgrade preserves existing notes.
- All core operations are keyboard accessible.

**Stretch:** Add a graph view of note relationships and a conflict-free export format.

## 56. Offline-First Field Survey App

**What you are building:** A form-based survey tool that stores submissions locally when a network is unavailable.

**Problem to solve:** Field workers may need to collect structured information where connectivity is unreliable.

**Core requirements**
- Define a survey schema with required, optional, and conditional questions.
- Validate answers before saving.
- Store submissions locally in IndexedDB.
- Show draft, saved, and pending-export states.
- Export submissions as JSON or CSV.
- If you add a sync demonstration, use a mock endpoint and explain that production sync requires server-side identity, authorization, and conflict handling.
- Minimise personal data collected in sample forms.

**Acceptance tests**
- Offline submission can be saved locally.
- Invalid submissions show field-level feedback.
- Export preserves all documented fields.
- Large text and special CSV characters are handled.
- The app does not claim that local storage is a secure backup.

**Stretch:** Add schema versioning for surveys and a review queue before export.

## 57. Multi-View E-Commerce Frontend Simulator

**What you are building:** A realistic storefront simulation with catalogue, product detail, cart, and mock checkout.

**Problem to solve:** Understand how independent views share application state without a framework.

**Core requirements**
- Product catalogue with search, filters, and sorting.
- Product detail route or URL-addressable view.
- Cart with quantity and stock rules.
- Derived totals calculated from product data.
- Mock checkout with form validation and order summary.
- Persist cart and preferences locally.
- Clearly label checkout as a simulation; no payment or order is transmitted.

**Architecture guidance**
- Keep product data separate from cart state.
- Use pure functions for subtotal and quantity updates.
- Treat URL navigation and browser history as part of application state.
- Render all user-generated strings safely.

**Acceptance tests**
- Cart totals are derived, not manually patched.
- Invalid quantities are rejected.
- Browser back/forward navigation works.
- Refresh restores the cart.
- Mock order completion clears or preserves the cart according to a documented rule.

**Stretch:** Add product comparison and a saved-items list.

## 58. Browser Security Demonstration Lab

**What you are building:** An educational sandbox demonstrating common client-side security mistakes and safer alternatives.

**Problem to solve:** Learn why browser-side validation and unsafe DOM rendering are not security boundaries.

**Core requirements**
- Demonstrate safe text rendering versus unsafe HTML insertion using inert, clearly labelled examples.
- Show input validation as a usability measure, not server-side trust.
- Demonstrate URL parsing and allow-list validation for a mock navigation feature.
- Explain same-origin policy and CORS at a conceptual level.
- Show safe handling of untrusted imported JSON.
- Do not create credential-harvesting pages, exploit payloads against real targets, or instructions for attacking systems.

**Acceptance tests**
- The safe example renders user input as text.
- The app never executes submitted demonstration strings.
- Explanations distinguish encoding, validation, and authorization.
- No data is sent to an external service.
- The README states the lab is educational and local-only.

**Stretch:** Add a threat-model worksheet for a fictional notes application.

## 59. Vanilla JavaScript Testing Workbench

**What you are building:** A small test runner and test suite for your own pure JavaScript functions.

**Problem to solve:** Developers need a repeatable way to verify behavior after changing code.

**Core requirements**
- Write a tiny assertion library: equal, deepEqual, truthy, throws.
- Run test cases and report pass/fail counts.
- Capture thrown errors without stopping the entire suite.
- Group tests by module.
- Include tests for boundary and invalid inputs.
- Explain the limitations of a home-grown test runner compared with mature testing tools.

**Acceptance tests**
- A failing assertion is reported with its test name.
- One failing test does not prevent later tests from running.
- Deep comparison handles arrays and plain objects according to documented semantics.
- Async tests are awaited and timeouts are handled.
- Test results are deterministic.

**Stretch:** Add a simple coverage-by-function checklist and mutation-testing exercise performed manually.

## 60. Final Capstone — Browser-Based Project Management Workspace

**What you are building:** A multi-view workspace for managing projects, tasks, notes, and progress using browser-native JavaScript.

**Problem to solve:** Bring together DOM architecture, data modelling, asynchronous workflows, persistence, accessibility, and testing in one coherent application.

**Required features**
- Project creation, editing, archiving, and deletion.
- Task assignment within a project, priority, due date, and status.
- Board and list views with search, sorting, and filters.
- Notes linked to projects and tasks.
- Dashboard with derived metrics; never store totals that can be calculated from source records.
- IndexedDB persistence with schema versioning.
- Import/export with preview, validation, and recovery from invalid files.
- URL-addressable selected project and view.
- Keyboard-accessible interactions and responsive layout.
- Loading, empty, error, and recovery states.

**Required engineering deliverables**
1. Product brief and user stories.
2. Architecture diagram and module responsibility map.
3. Data model with IDs, relationships, and schema version.
4. Pure domain functions for task and project transitions.
5. Test matrix for normal, boundary, invalid, and async cases.
6. Accessibility checklist and keyboard test recording.
7. Performance notes based on measured data.
8. Privacy and security limitations.
9. Reproducible setup guide and demo.

**Final acceptance gate**
A reviewer can clone the repository, open the app, create a project, manage tasks, refresh and recover data, export/import a backup, navigate with the keyboard, and reproduce the documented tests. Every feature must work; screenshots alone are not evidence of completion.

---

## Project review rubric

Score each category 0–3:

| Category | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Requirements | Missing | Partial | Main flows | All acceptance criteria |
| Logic | Incorrect | Happy path | Edge cases | Tested and well factored |
| Architecture | Tangled | Some separation | Clear modules | Explicit boundaries and contracts |
| UX/accessibility | Inaccessible | Basic | Keyboard and semantics | Tested, responsive, robust feedback |
| Reliability | Crashes | Basic errors | Recovery states | Failure modes systematically tested |
| Documentation | None | Setup only | Setup and tests | Trade-offs, limits, and reproducibility |

Maximum: 18. A score of 15–18 indicates a strong portfolio candidate, not automatic production readiness. Ask another developer to review the code before presenting it as professional work.

## Suggested order

- Projects 31–38: complete in sequence; focus on fundamentals and clean event handling.
- Projects 39–46: choose one project every 3–5 days and write tests for its core logic.
- Projects 47–54: spend 5–8 days each; measure behavior and document browser constraints.
- Projects 55–60: treat each as a portfolio milestone; plan, implement, test, review, and demo.

**Rule:** Do not rush to finish 60 projects. Six well-engineered projects with tests, readable code, and clear explanations are stronger evidence of skill than 60 copied interfaces.
