# SpotifyClauded

SpotifyClauded is a full-stack music app with an Express API and a React/Vite
frontend. The API can serve the built frontend locally, or the frontend and API
can be deployed as separate Render services.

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

Deploy two services from this repository:

### Backend (Web Service)

- Root Directory: repository root
- Build Command: `npm ci`
- Start Command: `npm start`
- Environment variables:
  - `MONGO_URI`: MongoDB connection string
  - `JWT_SECRET`: long, random secret
  - `IMAGEKIT_PRIVATE_KEY`: ImageKit private key
  - `CLIENT_ORIGIN`: the deployed frontend URL, including `https://` and no
    trailing slash

The API health endpoint is `/api/health`.

### Frontend (Static Site)

- Root Directory: `frontend`
- Build Command: `npm ci && npm run build`
- Publish Directory: `dist`
- Environment variable:
  - `VITE_API_URL`: backend service URL, including `https://` and no trailing
    slash (for example, `https://your-api.onrender.com`)

Set `CLIENT_ORIGIN` to the frontend's Render URL. If either service URL changes,
update the corresponding environment variable and redeploy the affected service.

## Secrets and local configuration

Do not commit `.env` files or real credentials. The root `.gitignore` excludes
them; `.env.example` contains only variable names and safe placeholders. Set
production secrets in the Render dashboard.
