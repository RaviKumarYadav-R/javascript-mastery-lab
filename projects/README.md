# Portfolio Projects

## Extended project challenge bank

Continue with **[Projects 31–60](./PROJECT-CHALLENGES-31-60.md)**. This second volume adds 30 new projects focused on date/time, Canvas, media, IndexedDB, Web Workers, URL state, browser security concepts, testing, offline-first design, and larger Vanilla JavaScript capstones.

## Progressive project challenge bank

Start with **[30 Vanilla JavaScript Project Challenges](./PROJECT-CHALLENGES.md)**. The track progresses from beginner DOM exercises to advanced browser applications and six portfolio capstones. Every challenge includes requirements, acceptance tests, and stretch goals. It is intentionally browser-native: HTML, CSS, Vanilla JavaScript, and Web APIs only.


Build these in order. Each project is a specification, not a copy-paste tutorial. Create a separate directory per project and document setup, decisions, limitations and test commands.

## Project 1 — CLI Task Manager

**Goal:** a robust command-line application that stores tasks in a local JSON file.

Requirements:
- Create, list, complete, edit and delete tasks.
- Validate IDs and user input.
- Handle missing, malformed and unwritable data files.
- Keep domain logic separate from CLI parsing and file persistence.
- Add unit tests for domain rules and integration tests for persistence.
- Document backup and data-corruption behavior.

Stretch: filters, due dates, sorting, import/export and migration from an older data format.

Acceptance: a fresh clone can run the CLI; invalid input produces useful errors; tests cover empty and corrupted storage.

## Project 2 — Browser Task Board

**Goal:** an accessible single-page task board.

Requirements:
- Add, edit, complete, delete and filter tasks.
- Use semantic HTML and keyboard-operable controls.
- Persist data with a versioned storage format.
- Render user-provided text safely.
- Handle storage failures and empty states.
- Separate state transitions from DOM rendering.

Stretch: drag-and-drop with keyboard alternative, undo, search and import/export.

Acceptance: no mouse required for core workflows; no unsafe HTML insertion; state behavior has automated tests.

## Project 3 — Node.js Task API

**Goal:** expose task operations over HTTP.

Requirements:
- REST-style routes and appropriate status codes.
- Request validation at the boundary.
- Stable error response shape.
- Persistence abstraction and integration tests.
- Configuration validation and structured logs.
- Request size limits and safe error handling.

Stretch: database adapter, pagination, filtering, API versioning and rate limiting.

Acceptance: documented endpoints, automated tests for success and failure paths, no secrets committed.

## Capstone — Integrated Task Platform

Connect the browser application to the API. Add authentication only after authorization boundaries, password/session handling and threat model are understood.

Deliver:
- Architecture diagram and data-flow explanation.
- Setup guide and environment example.
- Unit, integration and end-to-end test strategy.
- Security review and known limitations.
- Demo screenshots or recording.
- Release notes and reproducible deployment instructions.

## Required project documentation

Every project README must include problem statement, user stories, architecture, setup, scripts, API/data contracts, test strategy, trade-offs, security notes, limitations and future work.
