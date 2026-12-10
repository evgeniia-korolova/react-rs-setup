# Decision log — Weather Dashboard (Task 1)

## 2026-12-10 — Geocoding API and Location DTO validation

- **Did:** After Codex suggested two changes in a code review, I removed the special case that treated HTTP 404 as an empty result and added geographic range checks for latitude (`-90` to `90`) and longitude (`-180` to `180`). I implemented both changes myself. Tests passed after implementation.
- **Options considered:** Keep treating 404 as no results or handle all unsuccessful HTTP responses as errors; validate coordinate types only or also enforce geographic ranges.
- **Decision & justification:** I accepted both suggestions because an empty successful `results` array represents no matches, HTTP failures should remain errors, and coordinates outside geographic ranges are invalid.
- **Concepts explained:** No-match responses are distinct from HTTP failures; latitude and longitude have valid geographic ranges.
- **TODO:** None.
- **Skills used:** /review
