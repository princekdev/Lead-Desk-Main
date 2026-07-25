# LeadDesk Mini

A lead capture and management application built for the **Digital Heroes Internship Qualification Task**. It started as a public-facing lead form and dashboard (Task A) and has been extended with real, database-backed authentication so only signed-in administrators can view or manage leads (Task B).

> MERN stack — MongoDB, Express, React, Node. No TypeScript. No Next.js. No third-party auth providers (Firebase/Auth0/Clerk/Supabase) — authentication is hand-rolled with JWT + bcrypt.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Data Model](#data-model)
- [Authentication Approach](#authentication-approach)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Run Locally](#run-locally)
- [API Endpoints](#api-endpoints)
- [Deployment](#deployment)
- [Test Credentials](#test-credentials)
- [Security Notes](#security-notes)

---

## Project Overview

LeadDesk Mini gives a small team one place to capture inbound inquiries and move them through a simple pipeline. A visitor submits their details through a public form; the submission is stored in MongoDB as a **lead**. An authenticated admin then reviews, searches, and updates the status of each lead (`New` → `Contacted` → `Closed`) from a protected dashboard. The public landing page and lead form require no login; the admin dashboard does.

---

## Features

- **Public landing page** — Hero, Features, Why Choose Us, CTA, and Contact form sections.
- **Lead form** — name, email, budget range, message, with inline client-side validation mirrored by server-side validation.
- **MongoDB storage** — every lead is persisted with Mongoose, including status and timestamps.
- **Admin dashboard (`/admin`)** — live stats (Total / New / Contacted / Closed), a responsive lead table, and an inline status dropdown that updates MongoDB instantly.
- **Real-time search** — filter leads by name or email as you type (debounced).
- **Authentication** — real, MongoDB-backed login with hashed passwords and JWT sessions stored in an HTTP-only cookie (not localStorage).
- **Protected routes** — `/admin` is inaccessible without a valid session; unauthenticated visitors are redirected to `/login`.
- **Session persistence** — refreshing the browser keeps the admin logged in; logging out clears the session everywhere.
- **Loading, empty, and error states** throughout, plus toast notifications for every user action.

---

## Tech Stack

**Frontend:** React (Vite), React Router DOM, Tailwind CSS, Axios
**Backend:** Node.js, Express.js
**Database:** MongoDB Atlas, Mongoose
**Authentication:** JWT (`jsonwebtoken`), `bcryptjs`, HTTP-only cookies (`cookie-parser`)
**Other:** dotenv, cors, morgan, express-validator, validator
**Deployment:** Frontend → Vercel, Backend → Render, Database → MongoDB Atlas

---

## Data Model

### Lead

| Field       | Type     | Notes                                                     |
| ----------- | -------- | ------------------------------------------------------------ |
| `name`      | String   | required, 3–100 characters                                     |
| `email`     | String   | required, valid email format                                     |
| `budget`    | String   | required, one of: `Under $500`, `$500-1000`, `$1000-5000`, `Above $5000` |
| `message`   | String   | required, 15–2000 characters                                       |
| `status`    | String   | `New` \| `Contacted` \| `Closed` — defaults to `New`                  |
| `createdAt` | Date     | set automatically by Mongoose timestamps                                |

### Admin

| Field       | Type     | Notes                                                  |
| ----------- | -------- | ---------------------------------------------------------- |
| `name`      | String   | required                                                      |
| `email`     | String   | required, unique, used to log in                                |
| `password`  | String   | required, stored **only** as a bcrypt hash — never in plain text |

Admin documents are never returned to the client with their password field (`select: false` on the schema, plus the API only ever responds with `id`, `name`, `email`).

---

## Authentication Approach

Authentication is implemented from scratch with JWT + bcrypt — no Firebase/Auth0/Clerk/Supabase, no hardcoded credentials, no localStorage tokens.

**Password hashing.** Each Admin document hashes its password with `bcryptjs` in a Mongoose `pre("save")` hook before it's ever written to MongoDB. Login compares the submitted password against the stored hash with `bcrypt.compare` — the plain-text password is never stored or logged.

**JWT + HTTP-only cookie.** On successful login, the backend signs a JWT (`{ id: admin._id }`, `JWT_SECRET`, `JWT_EXPIRES_IN`) and sets it as an **HTTP-only** cookie (`leaddesk_token`). Because it's HTTP-only, client-side JavaScript can never read or tamper with it — this is what "not localStorage-only authentication" means in practice. In production, the cookie is set with `secure: true` and `sameSite: "none"` so it survives the cross-origin Vercel ↔ Render setup; locally it uses `sameSite: "lax"`.

**Authentication middleware.** `requireAuth` (in `server/middleware/requireAuth.js`) reads the cookie, verifies the JWT, loads the matching Admin from MongoDB, and attaches it to `req.admin`. If the cookie is missing, invalid, or expired, it responds `401` with a clear message rather than throwing — the frontend uses that status code to redirect to `/login`. Every admin-only route (`GET /api/leads`, `PATCH /api/leads/:id/status`, `GET /api/auth/me`) is wrapped in this middleware. The public lead-submission endpoint (`POST /api/leads`) is intentionally left open, since visitors need to submit leads without an account.

**Login flow.**
1. Admin submits email + password on `/login`.
2. Backend validates the payload (`express-validator`), looks up the Admin by email, and compares the password hash.
3. On success, a signed JWT is generated and set as an HTTP-only cookie; the response body contains only `{ id, name, email }`.
4. The frontend's `AuthProvider` stores this admin object in React state and redirects to `/admin`.

**Session persistence flow.** On every full page load, the frontend calls `GET /api/auth/me`. If the HTTP-only cookie is still valid, this returns the admin's profile and the app treats the user as logged in — no localStorage involved, so a fresh browser with a valid cookie stays logged in, and a fresh browser with no cookie is treated as logged out.

**Logout flow.** `POST /api/auth/logout` clears the cookie server-side (`res.clearCookie`); the frontend clears its local admin state and redirects to `/login`. Because the cookie is HTTP-only and cleared server-side, there's nothing left in the browser to "remember" the session.

**Protected routes on the frontend.** `<ProtectedRoute>` wraps `/admin`. While the initial `/api/auth/me` check is in flight it shows a loading state; once resolved, it renders the dashboard if authenticated or redirects to `/login` (preserving the originally requested path) if not.

---

## Project Structure

```
leaddesk-mini/
├── client/                          # React frontend (Vite)
│   ├── src/
│   │   ├── components/               # Navbar, Footer, ProtectedRoute, form fields, tables, etc.
│   │   ├── pages/                     # LandingPage, LeadFormPage, LoginPage, AdminDashboard, NotFound
│   │   ├── hooks/                      # useAuth, useLeads, useToast
│   │   ├── services/                    # api.js, leadService.js, authService.js
│   │   ├── utils/                        # shared validation logic
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   ├── vercel.json
│   └── .env.example
│
└── server/                          # Express backend
    ├── controllers/                   # leadController.js, authController.js
    ├── routes/                         # leadRoutes.js, authRoutes.js
    ├── models/                          # Lead.js, Admin.js
    ├── middleware/                       # validateLead, validateAuth, requireAuth, errorHandler, preventDuplicate
    ├── config/                            # db.js (MongoDB connection)
    ├── scripts/                            # seedAdmin.js (one-time admin creation)
    ├── server.js
    └── .env.example
```

---

## Installation

### Backend

```bash
cd server
npm install
```

### Frontend

```bash
cd client
npm install
```

### Environment Variables

Copy the example files and fill in your own values:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

**`server/.env`**

| Variable               | Description                                                        | Example                                  |
| ---------------------- | --------------------------------------------------------------------- | ----------------------------------------- |
| `PORT`                 | Port the Express server listens on                                       | `5000`                                     |
| `MONGODB_URI`          | MongoDB Atlas (or local) connection string                                | `mongodb+srv://user:pass@cluster.mongodb.net/leaddesk` |
| `CLIENT_URL`           | Frontend origin(s) allowed by CORS (comma-separated for multiple)          | `http://localhost:5173`                     |
| `NODE_ENV`             | `development` or `production`                                                | `development`                                |
| `JWT_SECRET`           | Long, random string used to sign JWTs                                          | `a1b2c3...`                                    |
| `JWT_EXPIRES_IN`       | How long a login session lasts                                                    | `7d`                                             |
| `SEED_ADMIN_NAME`      | Name used when creating the first admin (seed script only)                          | `Admin User`                                       |
| `SEED_ADMIN_EMAIL`     | Email used when creating the first admin (seed script only)                           | `admin@example.com`                                  |
| `SEED_ADMIN_PASSWORD`  | Password used when creating the first admin (seed script only)                          | `Admin@123`                                            |

**`client/.env`**

| Variable        | Description                     | Example                          |
| --------------- | ---------------------------------- | ---------------------------------- |
| `VITE_API_URL`  | Base URL of the backend API           | `http://localhost:5000/api`      |

---

## Run Locally

### 1. Create the first admin user

There are no hardcoded credentials anywhere in the codebase — the admin account must exist in MongoDB before you can log in. A seed script is provided:

```bash
cd server
npm run seed:admin
```

This reads `SEED_ADMIN_NAME` / `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` from `server/.env`, hashes the password, and inserts the Admin document. It's safe to re-run — it does nothing if an admin with that email already exists.

### 2. Start the backend

```bash
cd server
npm run dev      # nodemon, auto-restarts on change
# or: npm start
```

Runs on `http://localhost:5000` (or your configured `PORT`).

### 3. Start the frontend

```bash
cd client
npm run dev
```

Runs on `http://localhost:5173`.

- Landing page: `http://localhost:5173`
- Lead form: `http://localhost:5173/lead-form`
- Login: `http://localhost:5173/login`
- Admin dashboard (protected): `http://localhost:5173/admin`

---

## API Endpoints

### Auth

| Method | Route              | Purpose                                                              | Access  |
| ------ | ------------------ | ------------------------------------------------------------------------- | -------- |
| POST   | `/api/auth/login`  | Validate email/password, set the HTTP-only session cookie                    | Public    |
| POST   | `/api/auth/logout` | Clear the session cookie                                                        | Private (requires valid session) |
| GET    | `/api/auth/me`     | Return the currently authenticated admin's profile                                | Private (requires valid session) |

### Leads

| Method | Route                    | Purpose                                                   | Access  |
| ------ | ------------------------ | -------------------------------------------------------------- | -------- |
| POST   | `/api/leads`             | Submit a new lead (the public lead form)                          | Public    |
| GET    | `/api/leads?search=term` | List all leads, optionally filtered by name/email                    | Private (admin only) |
| PATCH  | `/api/leads/:id/status`  | Update a lead's status (`New` / `Contacted` / `Closed`)                 | Private (admin only) |

All "Private" routes require the `leaddesk_token` HTTP-only cookie set at login; requests without a valid cookie receive `401 Unauthorized`.

**Example — login (`POST /api/auth/login`)**

```json
// Request
{ "email": "admin@example.com", "password": "Admin@123" }

// Success — 200
{ "success": true, "message": "Logged in successfully", "data": { "id": "...", "name": "Admin User", "email": "admin@example.com" } }

// Invalid credentials — 401
{ "success": false, "message": "Invalid email or password" }
```

**Example — unauthenticated request to a protected route**

```json
// 401
{ "success": false, "message": "Not authenticated. Please log in." }
```

---

## Deployment

### MongoDB Atlas

1. Create a free cluster.
2. Add a database user and allow network access (your IP, or `0.0.0.0/0` for a demo deployment).
3. Copy the connection string for `MONGODB_URI`.

### Backend → Render

1. Push this repo to GitHub.
2. Create a **Web Service** on Render pointed at the `server/` directory.
3. Build command: `npm install`. Start command: `npm start`.
4. Set environment variables (`PORT`, `MONGODB_URI`, `CLIENT_URL`, `NODE_ENV=production`, `JWT_SECRET`, `JWT_EXPIRES_IN`) using your deployed frontend's URL for `CLIENT_URL`.
5. Run the seed script once (via Render's shell, or temporarily locally against the Atlas URI) to create the admin account: `npm run seed:admin`.

### Frontend → Vercel

1. Import the repo into Vercel, project root `client/`.
2. Framework preset: **Vite**.
3. Set `VITE_API_URL` to your deployed Render backend, e.g. `https://your-app.onrender.com/api`.
4. `client/vercel.json` is included to handle client-side routing (React Router) on refresh/direct links.

### Post-deploy checklist

- [ ] Landing page loads and renders all sections
- [ ] Lead form submits successfully and the lead appears in MongoDB
- [ ] `/login` accepts the seeded admin credentials
- [ ] `/admin` is reachable only after login; visiting it while logged out redirects to `/login`
- [ ] Search filters the lead list in real time
- [ ] Changing a lead's status updates instantly and persists after refresh
- [ ] Refreshing the browser on `/admin` keeps the session (no re-login required)
- [ ] Logging out clears the session — `/admin` redirects back to `/login` afterward

---

## Test Credentials

Use the values you set in `server/.env` (`SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`) after running `npm run seed:admin`. For a fresh setup, the defaults in `.env.example` are:

```
Email:    admin@example.com
Password: Admin@123
```

> These are demo values for grading/evaluation purposes only — replace them with a strong, unique password before using this project with real data.

---

## Security Notes

- Passwords are hashed with `bcryptjs` (salted, `pre("save")` hook) — plain-text passwords are never stored or logged.
- Sessions use a signed JWT stored in an **HTTP-only** cookie — never localStorage/sessionStorage — so it can't be read or exfiltrated by client-side JavaScript.
- In production the cookie is set with `secure: true` and `sameSite: "none"` for the cross-origin Vercel/Render setup; `httpOnly` is always on.
- All admin routes (`GET /api/leads`, `PATCH /api/leads/:id/status`, `GET /api/auth/me`, `POST /api/auth/logout`) are protected by the `requireAuth` middleware and return `401` for missing, invalid, or expired tokens.
- CORS is restricted to the origin(s) in `CLIENT_URL` with `credentials: true`.
- All request bodies (auth and leads) are validated and sanitized server-side with `express-validator` / `validator`, independent of client-side checks.
- A short-window duplicate-submission guard prevents the same email + message pair from being saved twice within 30 seconds.
- Admin documents never expose the `password` field in any API response.

---

Built for [Digital Heroes Training Task](https://digitalheroesco.com).
