# Frontend

This folder contains the browser client for Clinic Visit Manager. It is a static HTML/CSS/JavaScript app that uses ES modules and communicates with the backend through `fetch`.

## Requirements

- Node.js and npm
- A static-file server, for example VS Code Live Server
- Backend running on `http://localhost:3000/api`

## Setup

```bash
npm install
```

## Run

Open `index.html` from this folder with Live Server. The backend currently allows requests from:

```text
http://127.0.0.1:5500
http://localhost:5500
```

## Important Files

- `index.html` - page entry point.
- `scripts/index.js` - initializes header, auth state, search form, and cards.
- `scripts/API/API.js` - backend request wrapper and token handling.
- `scripts/Configs/` - form, modal, input, and button configuration.
- `scripts/Components/` - reusable UI classes for forms, modals, cards, visits, inputs, buttons, and search.
- `styles/` - reset and app styles.

## Features

- Sign up and sign in.
- Store JWT token in `localStorage`.
- Show authenticated actions after login.
- Create, update, delete, show, and filter doctor visit cards.
- Supports cardiologist, dentist, and therapist card types.
