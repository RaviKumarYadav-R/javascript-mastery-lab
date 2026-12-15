# Engineering Standards

## Correctness
- Define input and output contracts.
- Validate untrusted input at boundaries.
- Handle expected failure modes explicitly.
- Avoid swallowing errors or returning misleading success values.
- Prefer deterministic functions where practical.

## Readability
- Use names that communicate intent.
- Keep functions focused and limit hidden side effects.
- Prefer early validation and clear control flow.
- Comment on why, not what obvious code does.
- Avoid abstractions until repeated complexity justifies them.

## Testing
- Test behavior, not implementation details.
- Include normal, boundary and invalid cases.
- Test asynchronous rejection and timeout paths.
- Keep tests deterministic; avoid arbitrary sleeps.
- A passing test suite is evidence, not proof of correctness.

## Security
- Treat network input, user input and environment data as untrusted.
- Never commit secrets.
- Avoid injecting untrusted strings into HTML.
- Use parameterized database operations when databases are introduced.
- Keep dependencies updated and review their purpose.

## Performance
- Measure before optimizing.
- Consider algorithmic complexity and memory use.
- Avoid repeated expensive DOM work.
- Bound concurrency and resource consumption.

## Git
- Commit one coherent change at a time.
- Use descriptive messages, e.g. feat: validate task creation.
- Do not commit generated files, secrets or local environment files.
- Review git diff before committing.
