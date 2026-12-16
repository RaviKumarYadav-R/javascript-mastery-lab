# JavaScript Mastery Lab — Engineering Roadmap

A project-driven path from intermediate JavaScript toward full-stack and AI application engineering. The aim is demonstrable competence: code you can explain, test, debug, review and ship.

## Operating principles

- Build from first principles; do not memorize output snippets.
- Use current language and runtime documentation when behavior is version-sensitive.
- Every module ends with an implementation and an evidence-based exit gate.
- Prefer small coherent commits and review every diff.
- Learn browser and Node runtimes as distinct host environments.
- Treat security, accessibility, testing and performance as engineering requirements.

## Curriculum

| Stage | Focus | Evidence |
|---|---|---|
| 0 | Environment, Git, Node, baseline assessment | Reproducible local setup |
| 1 | Values, coercion, control flow, functions, scope, arrays | Pure utility library with tests |
| 2 | Identity, mutation, copying, Map/Set, prototypes, composition | In-memory repository |
| 3 | Call stack, event loop, promises, fetch, cancellation, concurrency | Resilient async client |
| 4 | DOM, events, accessibility, storage, browser security | Keyboard-accessible browser app |
| 5 | Node, ESM, HTTP, filesystem, testing, tooling | Tested REST API |
| 6 | Complexity, profiling, architecture, reliability, security | Reviewed and measured codebase |
| 7 | Portfolio integration and technical communication | Shipped projects and design notes |

## Detailed weekly pacing (24 weeks)

- Weeks 1–2: baseline, values, types, equality and coercion.
- Weeks 3–4: control flow, functions, lexical scope, closures and array transformations.
- Weeks 5–6: object identity, copying, collections, prototypes and classes.
- Week 7: composition, encapsulation and module project.
- Weeks 8–9: execution model, tasks, microtasks and promise semantics.
- Weeks 10–11: fetch, HTTP failures, cancellation, concurrency and retry policy.
- Weeks 12–13: DOM, events, forms and accessibility.
- Weeks 14–15: storage, security boundaries, browser debugging and browser project.
- Weeks 16–17: Node runtime, ESM, filesystem and streams.
- Weeks 18–19: HTTP API, validation, tests, logs and tooling.
- Weeks 20–21: complexity, profiling, architecture, reliability and security review.
- Weeks 22–24: portfolio projects, capstone, interview practice and technical writing.

Pacing is a planning aid, not a deadline. Spend longer when exit criteria are not met.

## Daily six-hour structure

1. 90 min — concept study and written explanation.
2. 150 min — coding from a blank file.
3. 60 min — tests, debugging and edge cases.
4. 45 min — retrieval practice and interview explanation.
5. 15 min — progress log and next deliverable.

## Exit gate

A topic is complete only when you can:
- explain the mechanism without notes;
- implement a representative problem unaided;
- test normal, boundary and invalid cases;
- debug a deliberately introduced defect;
- discuss complexity, security or design trade-offs where relevant.

## Next learning layers

After this JavaScript core, continue into TypeScript, React, databases, authentication, deployment, and AI application engineering (model APIs, structured outputs, tool calling, retrieval, evaluation, observability and cost controls). Do not skip language/runtime fundamentals to rush into frameworks.

## Reference policy

Prefer primary documentation for normative behavior:
- MDN JavaScript Guide: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide
- ECMAScript specification: https://tc39.es/ecma262/
- Node.js documentation: https://nodejs.org/docs/latest/api/
- Web platform specifications: https://html.spec.whatwg.org/ and https://dom.spec.whatwg.org/

Verify version-specific details against the runtime actually used in this repository.
