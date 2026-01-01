# TASK LOG - Wink MVP

Date: 2026-01-01

- Initialized Next.js (App Router TS) and Tailwind v4; set up shadcn/ui components
- Added Prisma schema (SQLite). Adjusted interests to interestsJson for SQLite limitation. Ran migration and generated client under lib/generated/prisma.
- Implemented NextAuth Credentials with API route, login page. Added signup API/page.
- Added middleware to protect app routes.
- Added Navbar with conditional auth UI.
- Implemented Profile API and onboarding page (text fields). Photo upload pending.
- Built Discover page (basic list) with Wink action creating mutual Match.
- Built Matches page and Chat page with DB-backed posting (polling to be added).
- Implemented Block and Report endpoints; Admin page to view reports.
- Seed script with 10 demo users, 2 matches, and messages.
- Updated dev script to run on port 12000.

Next:
- Add polling to chat, filters on Discover, local photo upload handler.
- Create README.md and expand .env.example docs.
- Run dev and build, fix any errors.
