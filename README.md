# Dynamic Blogging Platform

**Project Code:** FS07P3A · **Organization:** Rixi Lab Technologies · **Stack:** MERN + Docker

A full-stack blogging platform for writers and readers — write in a rich text editor, publish instantly, search in real time, and engage through likes and threaded comments.

`React 19` · `Node.js` · `Express` · `MongoDB` · `Tailwind CSS v4` · `Docker`

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Setup — Local (Node.js)](#setup--local-nodejs)
- [Setup — Docker](#setup--docker)
- [API Reference](#api-reference)

---

## Overview

The Dynamic Blogging Platform gives content creators a complete authoring-to-publishing pipeline: a rich text editor for drafting, a personal dashboard for managing posts, and social features (likes, comments) to drive reader engagement — all wrapped in a responsive, toast-notified UI.

## Features

| Category | What it does |
|---|---|
| **Auth** | Signup/login/logout with `bcryptjs` password hashing and JWT stored in HTTP-only cookies. Protected routes on both client and server. |
| **Editor** | Rich text authoring via `react-quill-new` (React 19 compatible) — bold, italics, headers, lists, links. Slugs are auto-generated and sanitized. |
| **Blog CRUD** | Create, read, update (via dashboard), and delete posts, with ownership checks on destructive actions. |
| **Engagement** | Toggleable likes with optimistic UI, and threaded comments (add/view/delete). |
| **Search** | Real-time keyword search using MongoDB `$text` indexing across titles, tags, and content. |
| **UI/UX** | Tailwind CSS v4 styling, responsive across breakpoints, dynamic tab titles (`usePageTitle` hook), custom 404 page, toast feedback via `react-hot-toast`. |

## Tech Stack

**Frontend** — React 19 (Vite) · Tailwind CSS v4 · React Router DOM v6 · React Quill New · Axios · React Hot Toast

**Backend** — Node.js · Express.js · MongoDB + Mongoose · JWT + bcryptjs · cookie-parser, CORS, custom error/auth middleware

**DevOps** — Docker & Docker Compose, Node Alpine images, live-reload volume mapping

## Project Structure

```
FS07P3A_Dynamic Bloging Platform/
├── client/                      # React frontend
│   ├── Dockerfile
│   ├── src/
│   │   ├── components/          # Navbar, BlogCard, CommentSection, ProtectedRoute, ...
│   │   ├── context/              # AuthContext (global auth state)
│   │   ├── hooks/                 # usePageTitle
│   │   ├── pages/                 # Home, Login, Signup, Dashboard, Editor, BlogDetails, NotFound
│   │   ├── services/              # Axios instance/config
│   │   ├── App.jsx                # Route matrix
│   │   └── index.css              # Tailwind entry point
│   └── package.json
│
├── server/                      # Express backend
│   ├── Dockerfile
│   ├── controllers/             # auth, blog, comment, like
│   ├── middleware/              # auth guard, error handler
│   ├── models/                  # User, Blog, Comment (Mongoose)
│   ├── routes/                  # authRoutes, blogRoutes
│   ├── utils/                   # JWT token generator
│   ├── server.js
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

## Quick Start

Fastest path with Docker (recommended):

```bash
docker compose up --build
```

App is live at `http://localhost:5173`. No local Node/Mongo install needed. Skip to [API Reference](#api-reference) or read on for manual setup.

## Setup — Local (Node.js)

**Prerequisites:** Node.js v18+, a local MongoDB instance running at `mongodb://localhost:27017`.

### 1. Backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/dynamic-blogs
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=your_super_secret_refresh_key_here
JWT_REFRESH_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Start it:

```bash
npm run dev
```

### 2. Frontend

In a separate terminal:

```bash
cd client
npm install --legacy-peer-deps
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/DynamicBlogs
```

Start it:

```bash
npm run dev
```

Visit `http://localhost:5173`.

## Setup — Docker

**Prerequisites:** [Docker Desktop](https://www.docker.com/products/docker-desktop) installed and running.

From the project root (where `docker-compose.yml` lives):

```bash
docker compose up --build
```

This spins up three containers:

- **MongoDB** — with a persistent `mongo-data` volume
- **Express API** — port `5000`, with volume-mapped hot-reload
- **React frontend** — port `5173`, exposed via `--host` for network access

Visit `http://localhost:5173`. Stop with `Ctrl + C` or `docker compose down`.

## API Reference

Base path: `/DynamicBlogs`

### Auth — `/auth`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/signup` | Register a new user |
| `POST` | `/login` | Authenticate and issue an HTTP-only JWT cookie |
| `POST` | `/logout` | Clear the session cookie |

### Blogs & Engagement — `/blogs`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/` | List published posts (supports `?keyword=...`) | — |
| `POST` | `/` | Create a new post | ✅ |
| `GET` | `/my-blogs` | Posts authored by the current user | ✅ |
| `DELETE` | `/:id` | Delete a post by ID/slug | ✅ |
| `POST` | `/:id/like` | Toggle like/unlike | ✅ |
| `GET` | `/:id/comments` | Fetch comments for a post | — |
| `POST` | `/:id/comments` | Add a comment | ✅ |
| `DELETE` | `/:id/comments/:commentId` | Remove a comment | ✅ |