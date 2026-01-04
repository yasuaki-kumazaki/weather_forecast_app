# Testing

## Scope

Testing focuses on the **service layer** of the backend system. The service layer contains
the central business logic, including provider selection, data normalization, and error
handling.

Other layers such as HTTP controllers, database repositories, and external API clients are
not unit-tested in this work.

---

## Testing Approach

- Unit tests are used to validate service-layer behavior.
- Dependencies such as repositories and external API clients are mocked.
- Tests verify expected outputs and error conditions.

---

## Tools

- Test framework: Vitest
- Test environment: Node.js

---

## Covered Scenarios

- Correct selection of forecast provider based on input parameters
- Error handling when required metadata is missing
- Behavior when no weather parameters are available

---

## Limitations

- No integration or end-to-end tests are implemented.
- Controller and database behavior is verified through manual testing.
