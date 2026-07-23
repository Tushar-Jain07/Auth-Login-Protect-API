# Auth Login & Protect API

Assignment 4 for my FlyRank internship. This is a REST API that handles user authentication using Supabase and protects certain routes with JWT tokens.

## What it does

- Users can sign up and log in to get a JWT token
- Some routes are public (anyone can access)
- Some routes are protected (need a valid token)
- Swagger UI for testing the API in the browser

## Tech used

- Node.js + Express
- Supabase (for auth)
- swagger-ui-express (for docs)

## How to run

1. Clone the repo and install dependencies:

```bash
git clone https://github.com/Tushar-Jain07/Auth-Login-Protect-API.git
cd Auth-Login-Protect-API
npm install
```

2. Create a `.env` file with your Supabase credentials:

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_anon_key_here
PORT=3000
```

You can get these from your Supabase dashboard under **Project Settings > API**.

3. Start the server:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Auth? | What it does | Status Codes |
|--------|----------|-------|-------------|-------------|
| POST | `/auth/signup` | No | Create account | 201, 400 |
| POST | `/auth/login` | No | Login, get JWT | 200, 400, 401 |
| POST | `/auth/logout` | Yes | End session | 204, 401 |
| GET | `/public/info` | No | Public data | 200 |
| GET | `/protected/profile` | Yes | User profile | 200, 401 |
| GET | `/protected/dashboard` | Yes | Dashboard data | 200, 401 |

Protected routes need a Bearer token in the header:
```
Authorization: Bearer <your_token_here>
```

## Testing with curl

Sign up:
```bash
curl -X POST http://localhost:3000/auth/signup -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"password123"}'
```

Login:
```bash
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"password123"}'
```

Access protected route (paste the token you got from login):
```bash
curl http://localhost:3000/protected/profile -H "Authorization: Bearer YOUR_TOKEN"
```

## Swagger

Go to http://localhost:3000/docs to see all the routes. You can click the lock icon to paste your token and test protected routes right from the browser.

## Folder structure

```
├── src/
│   ├── server.js          # starts the server
│   ├── app.js             # express app setup
│   ├── supabaseClient.js  # supabase connection
│   ├── middleware/
│   │   └── auth.js        # checks JWT tokens
│   ├── routes/
│   │   ├── auth.js        # signup, login, logout
│   │   ├── public.js      # public route
│   │   └── protected.js   # protected routes
│   └── swagger/
│       └── openapi.json   # API spec for swagger
├── .env                   # secrets (not in git)
├── .gitignore
├── package.json
└── README.md
```

## Author

Tushar Jain
