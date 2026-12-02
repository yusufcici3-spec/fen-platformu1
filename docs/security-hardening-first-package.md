# Security hardening – first package

Branch: `security/first-hardening`

This package is intentionally not deployed to Production. It introduces schema changes and cookie-only browser authentication; review and apply the database migration only after a backup and a staging test.

## Changes

### Parent / student consent
- `ParentChild.isVerified` defaults to `false`; existing links are not trusted automatically.
- A parent request creates a pending link through `POST /api/veli/cocuk-bagla`.
- The student reviews requests through `GET /api/kullanicilar/veli-baglantilari/bekleyen` and approves one through `POST /api/kullanicilar/veli-baglantilari/:parentId/onayla`.
- Parent child lists, reports and parent notifications use verified links only.
- Student dashboard includes a pending-request panel.

### Teacher / student authorization
- Adds `TeacherStudent` explicit assignments.
- Teachers see only students explicitly assigned to them; grade-level matching alone grants no access.
- Admin assignment API:
  - `POST /api/kullanicilar/ogretmen-ogrenci-yetkisi` with `{ "teacherId": "...", "studentId": "..." }`
  - `DELETE /api/kullanicilar/ogretmen-ogrenci-yetkisi/:teacherId/:studentId`
- Student analytics, wrong-answer detail, exam results, teacher notes and assignment submissions enforce the assignment relation.
- Teacher assignment notifications are limited to assigned students.

### Rich text / XSS
- Adds an allowlist sanitizer using `sanitize-html`.
- Topic HTML and content blocks are sanitized before writes and when returned from the API, including legacy records.
- Escaped entities are no longer decoded into executable HTML in the frontend.

### Authentication
- Access and refresh tokens are set only as HttpOnly cookies; auth responses no longer include bearer tokens.
- Frontend API requests rely on cookies and no longer store the auth session in localStorage.
- Legacy `accessToken` consumers receive only a non-secret compatibility marker; the API client ignores it and never sends it as a Bearer token.
- Production cookies use `SameSite=None; Secure` for cross-origin frontend/API requests.
- Cookie-authenticated state-changing requests must carry an Origin in the trusted frontend allowlist.

## Database migration

Migration file: `database/migrations/202612020001_security_hardening/migration.sql`

Before applying:
1. Back up the target database.
2. Confirm `parent_child_links` exists and the migration history for the database is understood.
3. Apply in a non-production environment first.
4. Run `npx prisma generate` after schema changes.
5. Verify the student approval and admin assignment flows before production.

Do not use `db push` as a substitute for reviewing this migration.

## Verification performed

- Backend: `npm install --no-audit --no-fund` and `npm run build` passed in an isolated Vercel Sandbox with a dummy DATABASE_URL.
- Frontend: `npm ci --no-audit --no-fund` and `npm run build` passed in the same isolated sandbox.
- Prisma Client generation passed against the updated schema.
- No database connection, migration, or Production deployment was performed.

## Manual staging checks still required

- Parent request remains pending and cannot retrieve a report until the student approves.
- A student cannot approve a request addressed to another student.
- Teacher A cannot read Teacher B's student analytics, exam results, notes or submissions.
- Admin can assign and revoke teacher/student access.
- Sanitizer removes script tags, event-handler attributes and javascript: URLs while retaining ordinary editor formatting.
- Login, refresh and logout work with HttpOnly cookies; no auth token is present in localStorage or JSON responses.
- Cross-origin requests from an untrusted Origin are rejected.
- Test with the actual production frontend/API domains. If the frontend uses `fenvebilimkulubu.com` and the API remains on `*.vercel.app`, browser third-party-cookie restrictions may block sessions. Prefer a same-site API domain such as `api.fenvebilimkulubu.com` (with DNS and Vercel domain configuration) before production rollout.

## Follow-up findings outside this package

The build still reports the existing Next.js 14.2.5 security advisory and dependency deprecation notices (including `xss-clean` and Multer 1.x). These should be handled in a separately tested dependency-upgrade package rather than mixed into this authorization change.
