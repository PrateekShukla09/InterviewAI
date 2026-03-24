# Interview AI - Deployment Guide

This guide provides step-by-step instructions on how to deploy your "Interview AI" full-stack application. We will use **Render** for the Node.js backend and **Vercel** for the React frontend, as these are the industry standard free-tier hosting platforms.

---

## Part 1: Prerequisites

1.  **GitHub Repository:** Make sure your code is pushed to a GitHub repository. Both platforms easily integrate with GitHub.
2.  **MongoDB Atlas:** You already have your `MONGO_URI`. You will need this during backend deployment.
3.  **Google Gemini API Key:** You already have `GOOGLE_GENAI_API_KEY`. You will need this too.

---

## Part 2: Deploy Backend (Render.com)

1.  Go to [Render.com](https://render.com) and sign up/log in with your GitHub account.
2.  Click the **"New"** button and select **"Web Service"**.
3.  Connect your GitHub repository containing the backend code. (If your frontend and backend are in the same monorepo, connect the whole repository).
4.  **Configuration Settings:**
    *   **Name:** `interview-ai-backend` (or whatever you like)
    *   **Environment:** `Node`
    *   **Root Directory:** `Backend` (👈 Important! Since your backend is in a subfolder).
    *   **Build Command:** `npm install`
    *   **Start Command:** `node server.js`
5.  Scroll down to **Environment Variables** and add the following keys exactly as they appear in your local `.env`:
    *   `MONGO_URI`: `mongodb+srv://...`
    *   `JWT_SECRET`: `KEY-FOR-PROJECT`
    *   `GOOGLE_GENAI_API_KEY`: `AIza...`
    *   `NODE_ENV`: `production` (Required for secure cross-origin cookies)
    *   *(Optional for now) We will also add a `CLIENT_URL` later, but first, we need the frontend URL.*
6.  Click **"Create Web Service"**. Render will start building and deploying your backend.
7.  Once deployed, copy the **Render URL** (e.g., `https://interview-ai-backend.onrender.com`). You will need this for the frontend!

---

## Part 3: Deploy Frontend (Vercel.com)

1.  Go to [Vercel.com](https://vercel.com) and sign up/log in with GitHub.
2.  Click **"Add New..."** -> **"Project"**.
3.  Import the same GitHub repository.
4.  **Configuration Settings:**
    *   **Project Name:** `interview-ai-frontend`
    *   **Framework Preset:** `Vite`
    *   **Root Directory:** `Frontend` (👈 Important! Click "Edit" and choose the Frontend folder).
    *   *Build and Output Settings should automatically be correct for Vite (`npm run build` and `dist` directory).*
5.  Expand **Environment Variables** and add:
    *   **Key:** `VITE_API_URL`
    *   **Value:** Paste your Render backend URL here (e.g., `https://interview-ai-backend.onrender.com`). Make sure there is NO trailing slash `/` at the end.
6.  Click **"Deploy"**. Vercel will build and deploy your React app.
7.  Once deployed, copy your new **Vercel Frontend URL** (e.g., `https://interview-ai-frontend.vercel.app`).

---

## Part 4: Final Linkup (Connecting Both)

Your frontend knows how to talk to the backend, but your backend security (CORS) needs to allow the frontend!

1.  Go back to your Backend Web Service on **Render**.
2.  Go to the **"Environment"** tab on the left.
3.  Add a new Environment Variable.
    *   **Key:** `CLIENT_URL`
    *   **Value:** Paste your Vercel Frontend URL here (e.g., `https://interview-ai-frontend.vercel.app`). Again, no trailing slash.
4.  Click **"Save Changes"**. Render will redeploy your backend with the new allowed CORS origin.

---

## Congratulations! 🎉

Your application is now successfully deployed. You can visit your Vercel URL to log in, practice interviews, and test all features live!
