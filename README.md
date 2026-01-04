# Task App – Backend + Frontend

A simple task management app with an Express + MongoDB backend and a Next.js frontend.

## Tech Stack
- Backend: Node.js, Express, Mongoose, JSON Web Token, bcryptjs, CORS
- Database: MongoDB (local at mongodb://127.0.0.1:27017/taskApp)
- Frontend: Next.js, React, Tailwind CSS, Radix UI components

## Project Structure
```
.
├─ server.js                     # Express app entry
├─ routes/
│  ├─ auth.js                    # Auth routes: signup, login
│  └─ tasks.js                   # Task CRUD routes
├─ models/
│  ├─ User.js                    # User schema
│  └─ Task.js                    # Task schema
├─ Front-end/                    # Next.js app (App Router)
│  ├─ app/
│  │  ├─ page.tsx               # Landing page
│  │  ├─ login/                 # Login page
│  │  ├─ signup/                # Signup page
│  │  └─ dashboard/             # Task dashboard UI
│  ├─ components/               # UI components (task list, dialogs)
│  ├─ hooks/                    # Custom hooks (toast, etc.)
│  ├─ lib/api.js                # API calls to backend (BASE_URL=http://localhost:5000)
│  ├─ styles/                   # Tailwind styles
│  └─ package.json              # Frontend scripts/deps
└─ package.json                  # Backend deps
```

## Prerequisites
- Node.js LTS installed
- MongoDB running locally (defaults used in code)

## Setup & Run
### 1) Backend (Express)
From the project root:
```
npm install
```
Start MongoDB (if not already running), then start the server:
```
node server.js
```
Server runs at: http://localhost:5000

### 2) Frontend (Next.js)
From `Front-end/` folder:
```
# with npm
yarn install    # or: npm install or pnpm install
npm run dev     # or: pnpm dev or yarn dev
```
Frontend runs at: http://localhost:3000

Make sure the backend is running on port 5000, as the frontend expects `BASE_URL = http://localhost:5000` (see `Front-end/lib/api.js`).

## API Endpoints
Base URL: `http://localhost:5000`

- Auth
  - POST `/auth/signup`
    - Body: `{ name, email, password }`
    - Success: `{ message: "User created successfully" }`
  - POST `/auth/login`
    - Body: `{ email, password }`
    - Success: `{ token }`

- Tasks
  - GET `/tasks` – list all tasks
  - POST `/tasks` – create a task
    - Body: `{ title }`
    - Returns created task
  - PUT `/tasks/:id` – update a task
    - Body: partial task fields
  - DELETE `/tasks/:id` – delete a task

Note: Current sample endpoints do not enforce auth; token usage can be added as needed.

## Environment
- MongoDB connection string is configured in `server.js`:
  - `mongodb://127.0.0.1:27017/taskApp`
- If you use a different Mongo URL, update it in `server.js` and restart the server.

## Frontend Notes
- Signup page posts to `/auth/signup` and shows a toast on success, then redirects to `/login`.
- Login page posts to `/auth/login` and expects a JWT token response.
- Dashboard pages/components interact with `/tasks` endpoints for CRUD.

## Scripts
- Backend: No predefined npm scripts; run with `node server.js` from repo root.
- Frontend (from `Front-end/`):
  - `dev` – development server
  - `build` – production build
  - `start` – start production server after build

## Troubleshooting
- If the frontend can’t reach the backend, ensure:
  - Backend running on port 5000
  - CORS is enabled (it is in `server.js`)
  - No firewall blocking localhost ports
- Ensure MongoDB is running locally or the connection string points to a running instance.

## License
ISC (default). Update as needed.
