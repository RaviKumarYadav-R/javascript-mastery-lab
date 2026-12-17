# JavaScript Core Concepts — Independent Lessons

This track treats each language concept as its own lesson. Arrays, objects and functions are not bundled into one mega-lesson. Each directory has its own explanation, runnable source, tests and exercises.

## Lessons

| Lesson | Concept | Directory |
|---|---|---|
| 01 | Arrays | [01-arrays](./01-arrays/) |
| 02 | Objects | [02-objects](./02-objects/) |
| 03 | Functions | [03-functions](./03-functions/) |

## Run a lesson

Use Node.js 20 or newer. Enter one lesson directory and run:

```bash
npm test
node src/index.js
```

Each lesson is intentionally isolated. A learner should be able to study, run and test one concept without importing the code of another lesson.

## Scope rule

A lesson may mention another concept when needed for context, but its implementation and tests must prove the named concept. For example, the Arrays lesson does not become an Objects or Functions lesson merely because arrays can contain objects or be processed by callbacks.
