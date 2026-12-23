# Foody

A responsive MERN food-ordering website built with React, Vite, Express, Node.js, and MongoDB support.

## Run locally

1. Install dependencies:
   ```sh
   npm install
   npm run install:all
   ```
2. Start both apps:
   ```sh
   npm run dev
   ```
3. Open `http://localhost:5173`.

The Express API runs on `http://localhost:5000`. It serves a built-in dish catalog and in-memory CRUD fallback. To enable MongoDB, copy `server/.env.example` to `server/.env` and set `MONGO_URI`; the server seeds the `dishes` collection on first successful connection.
