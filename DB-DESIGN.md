# BV Proctor · Phase 1 database design

Use three PostgreSQL tables. The partner owns the exam and its answers; BV Proctor owns the launch and the device session.

| Table | One row per | Fields |
|---|---|---|
| `partners` | Partner organization | `id`, `name`, `status` (`active` or `disabled`), `api_key_hash`, `exam_url_route`, `created_at`, `updated_at` |
| `device_bindings` | Device session, created before the attempt | `id`, `public_key`, `attempt_id`, `partner_id`, `status` (`pending`, `connected`, `ended`, or `interrupted`), `interrupt_reason` |
| `agent_builds` | Downloadable Go binary for one OS and architecture | `id`, `version`, `os`, `arch`, `artifact_path`, `sha256` |

The backend picks a compatible build by OS and architecture. The binaries stay outside PostgreSQL.

## Rules

- `partners.api_key_hash` is unique. Start with one server-side API key per partner. Never store the raw key or give it to the agent.
- `exam_url_route` is the partner’s configured exam entry URL. Partner updates set `updated_at` explicitly.
- A binding starts with no `public_key` or `attempt_id`. Agent registration stores the public key; the partner attaches the attempt at **Begin**. Once set, `(partner_id, attempt_id)` is unique. The backend accepts only one active socket per binding.

This schema does not store launch commands, build assignments, exam answers, or analysis.
