# Challenge Quality and Difficulty Standard

## Core principle

Difficulty must increase gradually. A beginner must never be expected to produce production architecture, threat models, observability, or performance benchmarks before learning the underlying concept.

## Ten-step progression

1. **Beginner:** Explain the scenario, identify input/output, and state one simple rule.
2. **Beginner:** Write a tiny runnable example and predict its output.
3. **Easy:** Implement a minimal working solution.
4. **Easy:** Add one small feature.
5. **Pre-intermediate:** Handle missing, invalid, and boundary inputs.
6. **Intermediate:** Refactor into sensible functions/modules and add automated tests.
7. **Upper-intermediate:** Integrate the feature into a realistic workflow and handle a failure.
8. **Advanced:** Reproduce and fix a realistic defect; add a regression test.
9. **Expert:** Compare viable designs and justify trade-offs with evidence.
10. **Master:** Deliver a documented, tested, operable end-to-end solution.

## Standards by level

- Beginner/Easy: clarity, correct output, small runnable code. No unnecessary frameworks.
- Pre-intermediate/Intermediate: input handling, readable structure, tests, and debugging.
- Upper-intermediate/Advanced: integration, failure handling, security/performance when relevant.
- Expert/Master: architecture, trade-offs, reproducibility, operational concerns, and evidence.

## Review principles

- Acceptance criteria must match the challenge's difficulty.
- Explain unfamiliar technical terms in Hinglish without translating standard API names.
- Do not require a full production system for a beginner exercise.
- A solution must be reproducible at the level appropriate to the task.
- Increase complexity one meaningful step at a time.
