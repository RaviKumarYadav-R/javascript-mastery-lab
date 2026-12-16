# Advanced Lesson Authoring Standard

Every numbered topic in `1000-TOPICS.md` must eventually become a standalone lesson. A heading and a short example are not enough.

## Required lesson structure

1. Prerequisites and version assumptions.
2. Measurable learning outcomes.
3. Business problem and why the concept matters.
4. Precise mental model, terminology and platform semantics.
5. Deep dive into mechanics, invariants and lifecycle.
6. Complete runnable examples with setup and expected output.
7. Real-world case study: actor, goal, data, normal workflow and constraints.
8. At least two alternative designs with trade-offs.
9. Edge cases, failure modes and recovery behavior.
10. Security, privacy and trust-boundary analysis.
11. Complexity and performance measurement where relevant.
12. Automated tests for normal, boundary and failure behavior.
13. At least three exercises of increasing difficulty.
14. Debugging lab with a deliberate defect and root-cause analysis.
15. Interview questions with answer guidance.
16. Authoritative further reading.
17. Evidence-based completion rubric.

## Real-world case study quality bar

Specify the actor and business goal, system boundary, data involved, normal workflow, at least two realistic failure modes, constraints (latency, scale, security, cost or maintainability), chosen solution, rejected alternative and tests proving the behavior.

## Code quality

- Complete runnable examples; no hidden setup.
- State runtime/framework versions when relevant.
- Use descriptive names, explicit contracts and deterministic tests.
- Never include secrets, personal data or unsafe production shortcuts.
- Distinguish language guarantees from browser, Node, framework and vendor behavior.
- Verify technical claims against primary documentation.
- Do not invent benchmark results or label code secure without explaining the threat model.

## Review checklist

- [ ] Claims checked against authoritative documentation.
- [ ] Examples executed on the stated runtime/version.
- [ ] Expected output verified.
- [ ] Normal, boundary and failure tests included.
- [ ] Concrete business case study included.
- [ ] Trade-offs and rejected alternatives explained.
- [ ] Security/performance claims evidence-based.
- [ ] Exercises solvable from lesson material.
