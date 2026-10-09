# SpotifyClauded

SpotifyClauded is a full-stack music app with an Express API and a React/Vite
frontend. The Express server serves the built frontend, so both can run together
as one Render Web Service.

## Requirements

- Node.js
- MongoDB
- ImageKit credentials for music uploads

## Run locally

1. Install the backend and frontend dependencies:

   ```sh
   npm ci
   npm --prefix frontend ci
   ```

2. Copy `.env.example` to `.env` and fill in the backend values. For local
   development, `MONGO_URI`, `JWT_SECRET`, and `IMAGEKIT_PRIVATE_KEY` are
   required.

3. Start the backend and frontend development servers:

   ```sh
   npm run dev
   ```

   The API runs on `http://localhost:3000` and Vite runs on
   `http://localhost:5173`.

4. To build the frontend, run `npm run build` from the repository root.

## Deploy on Render

Deploy one Web Service from this repository:

- Root Directory: repository root (leave blank in Render)
- Build Command: `npm ci && npm --prefix frontend ci && npm run build`
- Start Command: `npm start`
- Environment variables:
  - `MONGO_URI`: MongoDB connection string
  - `JWT_SECRET`: long, random secret
  - `IMAGEKIT_PRIVATE_KEY`: ImageKit private key
  - `CLIENT_ORIGIN`: this service's Render URL, including `https://` and with
    no trailing slash (for example, `https://spotify-clauded.onrender.com`)

There is no separate Static Site service or publish directory. The build creates
`frontend/dist`, which the Express server serves alongside the API. The frontend
uses same-origin `/api` requests, so `VITE_API_URL` is not required. The API
health endpoint is `/api/health`.

## Secrets and local configuration

Do not commit `.env` files or real credentials. The root `.gitignore` excludes
them; `.env.example` contains only variable names and safe placeholders. Set
production secrets in the Render dashboard.
