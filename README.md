# Clinic Visit Manager

Clinic Visit Manager is a small full-stack JavaScript application for managing planned visits to doctors. A user can sign up, sign in, create visit cards, view more details, update cards, delete cards, and search/filter cards.

The project is split into two independent parts:

- `backend` - Express API with PostgreSQL, TypeORM, JWT authentication, and Yup validation.
- `frontend` - static HTML/CSS/JavaScript application built with ES modules and browser `fetch`.

## Main Features

- User registration and login.
- JWT token storage in `localStorage`.
- Protected API routes for profile and visit cards.
- Visit cards for three doctor types: cardiologist, dentist, and therapist.
- Different fields depending on the selected doctor.
- Card list rendering after authentication.
- Show more / hide card details.
- Update and delete existing cards.
- Search cards by text.
- Filter cards by priority and status.
- Seeded doctor records on backend startup.

## Tech Stack

Frontend:

- HTML5
- CSS3
- Vanilla JavaScript
- ES modules
- Font Awesome icons

Backend:

- Node.js
- Express
- PostgreSQL
- TypeORM
- bcrypt
- jsonwebtoken
- yup
- dotenv
- cors
- nodemon for development

## Requirements

Install these before running the project:

- Node.js 18 or newer
- npm
- PostgreSQL
- A static-file server for the frontend, for example the VS Code Live Server extension

The backend CORS configuration allows the frontend from:

- `http://127.0.0.1:5500`
- `http://localhost:5500`

If you use another frontend port, update `backend/src/server.js`.

## Installation

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

## Backend Configuration

Create a `.env` file inside the `backend` folder:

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

The backend uses TypeORM with `synchronize: true`, so tables are created automatically in development. This is convenient for local work, but should not be used for production without migrations.

## Running The Project

Start the backend:

```bash
cd backend
npm run dev
```

The API starts on:

```text
http://localhost:3000/api
```

Open the frontend with a static server from the `frontend` folder. With VS Code Live Server, open `frontend/index.html`; it should run at:

```text
http://127.0.0.1:5500
```

## Default Data

When the backend starts, it checks the `doctors` table. If it is empty, it creates three doctors:

- `Dr. House` - `cardiologist`
- `Dr. Strange` - `dentist`
- `Dr. Who` - `therapist`

These `speciality` values are important because the frontend sends them when creating or updating visit cards.

## How The App Works

On first load, the frontend checks whether a JWT token exists in `localStorage`.

If there is no token:

- The header shows `Login` and `SignUp` buttons.
- The user can create an account or sign in.

If there is a token:

- The header shows `Create Card` and `Profile`.
- The search form is displayed.
- Existing cards are loaded from the backend.

After successful login or signup, the token is saved in `localStorage` and is sent in the `Authorization` header for protected requests:

```text
Authorization: Bearer <token>
```

## Visit Card Fields

Common visit fields:

- `fullName` - patient full name.
- `visitGoal` - purpose of the visit.
- `visitDate` - planned visit date.
- `description` - short visit description.
- `priority` - `high`, `normal`, or `low`.
- `doctor` - `cardiologist`, `dentist`, or `therapist`.

Cardiologist-specific fields:

- `heartPressure`
- `weight`
- `age`
- `heartillnesses`

Dentist-specific fields:

- `lastVisitDate`

Therapist-specific fields:

- `age`

## API Endpoints

Base URL:

```text
http://localhost:3000/api
```

### Auth

Create a user:

```http
POST /auth/signup
```

Body:

```json
{
  "fullName": "Jane Doe",
  "phoneNumber": "+380501234567",
  "email": "jane@example.com",
  "password": "password123"
}
```

Sign in:

```http
POST /auth/signin
```

Body:

```json
{
  "email": "jane@example.com",
  "password": "password123"
}
```

Get current profile:

```http
GET /auth/profile
```

Requires JWT authorization.

### Cards

Get all cards:

```http
GET /cards
```

Get one card:

```http
GET /cards/:id
```

Create a card:

```http
POST /cards
```

Example body:

```json
{
  "fullName": "Jane Doe",
  "visitGoal": "Regular check",
  "visitDate": "2026-06-01",
  "description": "Patient wants a consultation",
  "priority": "normal",
  "doctor": "therapist",
  "age": 30
}
```

Update a card:

```http
PUT /cards/:id
```

Delete a card:

```http
DELETE /cards/:id
```

Search and filter cards:

```http
GET /cards/search?cardsSearch=jane&priority=normal&status=in%20progress
```

Supported query parameters:

- `cardsSearch` - text search across card fields and doctor data.
- `priority` - `high`, `normal`, or `low`.
- `status` - `finished` or `in progress`.

`finished` means `visitDate` is earlier than today. `in progress` means `visitDate` is today or later.

## Validation

Backend validation uses Yup.

Signup requires:

- `fullName`
- valid Ukrainian `phoneNumber`
- valid `email`
- `password` with at least 8 characters

Signin requires:

- valid `email`
- `password` with at least 8 characters

Cards require:

- `fullName`
- `visitGoal`
- `description`

Some additional fields are optional in the current backend schema, even when the frontend displays them.

## Project Structure

```text
proj1/
  backend/
    src/
      controllers/     API route definitions
      error/           Express error handler
      middleware/      Auth and validation middleware
      repository/      TypeORM entity schemas
      scheme/          Yup validation schemas
      seeds/           Initial doctor data
      service/         Request handling/business logic
      data-source.js   TypeORM PostgreSQL connection
      server.js        Express app entry point
    package.json
  frontend/
    index.html
    styles/
    scripts/
      API/             Fetch wrapper
      Components/      UI components
      Configs/         Form, modal, input, and button configs
      Errors/          Error display component
      index.js         Frontend entry point
    package.json
```

## Useful Commands

Backend development server:

```bash
cd backend
npm run dev
```

Backend production-style start:

```bash
cd backend
npm start
```

Install dependencies:

```bash
npm install
```

There are currently no automated test scripts configured in `package.json`.

## Notes For Development

- The frontend API base URL is defined in `frontend/scripts/API/API.js`.
- Backend routes are mounted under `/api` in `backend/src/server.js`.
- Protected routes require `Authorization: Bearer <token>`.
- The app currently returns all visits for all users from `GET /cards`; filtering by the authenticated user would be a useful future improvement.
- `node_modules` folders are present locally, but they should normally be excluded from version control with `.gitignore`.
