# Backend

This folder contains the REST API for Clinic Visit Manager. It uses Express, PostgreSQL, TypeORM, JWT authentication, bcrypt password hashing, and Yup validation.

## Requirements

- Node.js 18 or newer
- npm
- PostgreSQL

## Setup

```bash
npm install
```

Create `.env` in this folder:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=your_postgres_password
DB_NAME=doctor_visits
SECRET_KEY=replace_with_a_long_random_secret
NODE_ENV=development
```

Create the PostgreSQL database named in `DB_NAME` before starting the server.

## Run

Development mode:

```bash
npm run dev
```

Normal start:

```bash
npm start
```

The API is available at:

```text
http://localhost:3000/api
```

## API Summary

- `POST /api/auth/signup` - create account.
- `POST /api/auth/signin` - sign in and receive JWT token.
- `GET /api/auth/profile` - get current user profile.
- `GET /api/cards` - get cards.
- `GET /api/cards/search` - search/filter cards.
- `GET /api/cards/:id` - get one card.
- `POST /api/cards` - create card.
- `PUT /api/cards/:id` - update card.
- `DELETE /api/cards/:id` - delete card.

All `/api/cards` routes and `/api/auth/profile` require:

```text
Authorization: Bearer <token>
```

## Database

Entities:

- `User`
- `Doctor`
- `Visit`

The server seeds three doctors on startup if the `doctors` table is empty:

- `cardiologist`
- `dentist`
- `therapist`

TypeORM currently uses `synchronize: true`, which is suitable for local development only.
