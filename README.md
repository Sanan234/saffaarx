# SafarX — Smart Travel Platform

A responsive, vanilla HTML/CSS/JavaScript frontend with a Node.js + Express API and PostgreSQL database. This is a student-project starter with working registration/login, trip search, seat inventory, transactional demo booking, booking history API, admin overview API, and an optional AI-provider integration.

## Important truth about this build
- Seeded trips/operators are **sample/demo data**, not live Kohistan, Bookme or any other operator inventory.
- A confirmed booking in this project reserves a seat in your own SafarX database. It does **not** issue a commercial bus ticket or collect real money.
- The AI assistant uses a transparent planning-template fallback unless you configure a compatible AI API. It never claims to know live availability.
- Real operator inventory, live payments, SMS/WhatsApp notifications and production use require provider/operator agreements and additional verification/security work.

## Requirements
- Node.js 18+ (Node 20 LTS recommended)
- PostgreSQL 14+
- Git (optional)

## Run locally (Windows PowerShell)
1. Install Node.js and PostgreSQL.
2. Create a PostgreSQL database named `safarx`.
3. Open this folder in VS Code.
4. Copy `.env.example` to `.env` and set `DATABASE_URL`, plus a long random `JWT_SECRET`.
5. In pgAdmin Query Tool (connected to `safarx`), run `database/schema.sql`.
6. Open terminal in this folder and run:
   ```bash
   npm install
   npm run seed
   npm start
   ```
7. Open `http://localhost:5000`.

Demo admin account (seed script):
- Email: `admin@safarx.local`
- Password: `SafarX@12345`

Change/remove this account before any public deployment. Admin overview API is protected, but a full admin UI and operator dashboard are planned next.

## Optional live AI
Set all three values in `.env`:
- `AI_API_URL` — OpenAI-compatible chat completions endpoint
- `AI_API_KEY`
- `AI_MODEL`

Only use a provider whose terms allow your use. Free quotas are provider-controlled and may change. Never commit `.env` or expose the API key in browser JavaScript.

## API endpoints
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/travel/trips?from=Faisalabad&to=Lahore&date=YYYY-MM-DD`
- `GET /api/travel/trips/:id/seats`
- `POST /api/travel/ai/plan`
- `POST /api/bookings` (Bearer token required)
- `GET /api/bookings/mine` (Bearer token required)
- `GET /api/admin/overview` (admin token required)

## Before deployment
Set secure environment variables in the hosting provider, use a managed PostgreSQL database, set `NODE_ENV=production`, set a strong `JWT_SECRET`, restrict CORS to your deployed frontend origin, and change the seeded admin password. Enable HTTPS. Add rate limiting, email verification, password reset, audit logging, backups, privacy/terms pages, payment-provider integration and security review before handling real customer data or money.

## Project structure
```text
safarx/
  database/schema.sql
  public/index.html
  public/css/styles.css
  public/js/app.js
  scripts/seed.js
  src/middleware/auth.js
  src/routes/{auth,travel,bookings,admin}.js
  .env.example
  package.json
  server.js
```
