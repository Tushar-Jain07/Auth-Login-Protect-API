# Auth API — FlyRank Internship Assignment 4

A secure REST API built with **Node.js**, **Express**, and **Supabase Auth** that handles user authentication (Sign Up, Log In, Log Out) and protects specific routes using JWT verification middleware.

## Features

- **User Authentication** — Sign Up, Log In, and Log Out via Supabase Auth
- **JWT Token Verification** — Protected routes verify Bearer tokens using Supabase
- **Reusable Auth Middleware** — Token-checking logic extracted into a reusable middleware function
- **Public & Protected Routes** — Demonstrates open vs. secured API endpoints
- **Swagger UI** — Interactive API documentation at `/docs` with Bearer Auth support

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Auth Provider:** Supabase Auth (`@supabase/supabase-js`)
- **API Docs:** Swagger UI (`swagger-ui-express`)

## Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd "4th assignment"
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root with your Supabase credentials:

```env
SUPABASE_URL=your_project_url_here
SUPABASE_KEY=your_anon_key_here
PORT=3000
```

> **Where to find these:** Log in to [supabase.com](https://supabase.com), open your project, go to **Project Settings → API**. Copy the **Project URL** and **anon/public** key.

### 4. Run the server

```bash
npm run dev
```

You should see:

```
Server running on http://localhost:3000
Swagger docs at http://localhost:3000/docs
Server running and connected to Supabase
```

## API Reference

| Method | Endpoint              | Auth Required | Description                        | Status Codes       |
| ------ | --------------------- | ------------- | ---------------------------------- | ------------------ |
| POST   | `/auth/signup`        | ❌ No         | Register a new user                | 201, 400           |
| POST   | `/auth/login`         | ❌ No         | Log in and receive JWT             | 200, 400, 401      |
| POST   | `/auth/logout`        | ✅ Yes        | Log out (terminate session)        | 204, 401           |
| GET    | `/public/info`        | ❌ No         | Get public information             | 200                |
| GET    | `/protected/profile`  | ✅ Yes        | Get user profile data              | 200, 401           |
| GET    | `/protected/dashboard`| ✅ Yes        | Get dashboard data                 | 200, 401           |

### Authentication

Protected routes require a valid JWT in the `Authorization` header:

```
Authorization: Bearer <your_access_token>
```

Get your token by calling `POST /auth/login` with valid credentials.

## Usage Examples

### Sign Up

```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com", "password":"password123"}'
```

### Log In

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com", "password":"password123"}'
```

### Access Protected Route

```bash
curl http://localhost:3000/protected/profile \
  -H "Authorization: Bearer <PASTE_YOUR_ACCESS_TOKEN>"
```

### Access Public Route

```bash
curl http://localhost:3000/public/info
```

## Swagger UI

Interactive API documentation is available at **http://localhost:3000/docs**.

Click the **🔒 Authorize** button, paste your JWT, and test protected endpoints directly from the browser.

<!-- Add your Swagger UI screenshot here -->

## Project Structure

```
4th assignment/
├── .env                          # Supabase credentials (gitignored)
├── .gitignore
├── package.json
├── README.md
└── src/
    ├── server.js                 # Entry point
    ├── app.js                    # Express app setup + Swagger
    ├── supabaseClient.js         # Supabase SDK initialization
    ├── middleware/
    │   └── auth.js               # JWT verification middleware
    ├── routes/
    │   ├── auth.js               # /auth/signup, login, logout
    │   ├── public.js             # /public/info
    │   └── protected.js          # /protected/profile, dashboard
    └── swagger/
        └── openapi.json          # OpenAPI 3.0 specification
```

## Author

**Tushar Jain** — FlyRank Internship
