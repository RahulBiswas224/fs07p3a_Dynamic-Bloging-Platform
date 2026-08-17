```markdown
# Dynamic Blogging Platform - Backend (Server)

A robust, secure RESTful API built with **Node.js** and **Express.js**, backed by **MongoDB** and **Mongoose ODM** for data management and persistence.

---

## ⚙️ Features & Architecture

* **RESTful API Design:** Clean modular routing for authentication, blogs, likes, and comments.
* **Secure Authentication & Sessions:** Password hashing with `bcryptjs` and token-based authorization via JSON Web Tokens (JWT) stored securely in HTTP-only cookies.
* **Blog CRUD Lifecycle:** Complete creation, reading, and deletion capabilities with strict author ownership checks.
* **Social Engagement Engine:** Endpoints for toggling likes and managing threaded comment responses.
* **Database Text Indexing:** MongoDB text-search query filtering for real-time keyword and topic discovery.
* **Middleware Security & Error Handling:** Custom protection middleware for route guarding and centralized error response management.

---

## 📂 Directory Structure

```text
server/
├── controllers/          # Business logic handlers (authController, blogController, commentController, likeController)
├── middleware/           # Request verification and error handling (auth, errorHandler)
├── models/               # Mongoose schemas (User, Blog, Comment)
├── routes/               # API endpoint routing matrix (authRoutes, blogRoutes)
├── utils/                # Helper utilities (JWT Token generator)
├── Dockerfile            # Containerization blueprint for server
├── package.json          # Backend dependencies and scripts
└── server.js             # Express application entry point

```

---

## 🔌 API Endpoints Reference

### **Authentication (`/DynamicBlogs/auth`)**

* `POST /signup` — Register a new user account.
* `POST /login` — Authenticate user credentials and generate HTTP-only auth cookies.
* `POST /logout` — Clear auth cookies and terminate session.

### **Blogs & Engagement (`/DynamicBlogs/blogs`)**

* `GET /` — Retrieve all published articles (supports `?keyword=...` for search filtering).
* `POST /` — Create a new blog post (**Protected**).
* `GET /my-blogs` — Fetch articles authored by the currently logged-in user (**Protected**).
* `DELETE /:id` — Delete a specific blog post by ID (**Protected**).
* `POST /:id/like` — Toggle like/unlike status on an article (**Protected**).
* `GET /:id/comments` — Retrieve all comment responses for a blog post.
* `POST /:id/comments` — Add a new comment response (**Protected**).
* `DELETE /:id/comments/:commentId` — Remove a specific comment response (**Protected**).

---

## 🛠️ Setup & Installation

### Prerequisites

* Node.js (v18 or higher)
* Local MongoDB instance running (`mongodb://localhost:27017`)

### 1. Install Dependencies

```bash
npm install

```

### 2. Configure Environment Variables

Create a `.env` file in the `server/` root directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/dynamic-blogs
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=your_super_secret_refresh_key_here
JWT_REFRESH_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173

```

### 3. Run Development Server

```bash
npm run dev
