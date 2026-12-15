# Decision log — Character Catalog (Task 2)

## 2026-12-15 — API fixtures and invalid JSON coverage

- **Did:** Added a character-specific API fixture and invalid JSON response tests for both character API requests.
- **Options considered:** Keep sharing the list fixture or move the detail response fixture to the character API; leave malformed JSON untested or cover it for both API functions. Considered fixture ownership and API error-path coverage based on the review.
- **Decision & justification:** Followed the review recommendations; a separate explanation in the student's own words was not provided.
- **Concepts explained:** API tests should use fixtures owned by the API/entity they represent; malformed JSON is a distinct failure path from structurally invalid parsed data.
- **TODO:** None. I keep fixtures with their own entity to avoid cross-entity coupling, and test malformed JSON separately from valid JSON with an invalid structure because they are different error cases.
