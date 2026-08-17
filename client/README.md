```markdown
# Dynamic Blogging Platform - Frontend (Client)

A modern, high-performance client-side application built with **React 19** and **Vite**, styled using **Tailwind CSS v4**, and designed for content creators and readers.

---

## Features & Architecture

* **Modern React 19 & Vite Build:** Fast compilation and modern concurrent rendering features.
* **Tailwind CSS v4 Integration:** Utility-first styling with modern CSS configuration.
* **Rich Text Editing:** Integrated WYSIWYG editor using `react-quill-new`, ensuring full compatibility with React 19 for creating formatted stories.
* **Client-Side Routing:** Protected and public routes managed via `React Router DOM`.
* **Authentication Context:** Global state management for user login/signup sessions and secure HTTP-only cookie handling.
* **Interactive Engagement:** Dynamic like/unlike toggles with optimistic UI updates and a threaded comment response system.
* **Real-Time Search:** Instant keyword and title filtering on the home feed leveraging backend text indexes.
* **UX Enhancements:** Custom dynamic browser page titles (`usePageTitle`), toast notifications (`react-hot-toast`), and a custom 404 Not Found error handling view.

---

## Directory Structure

```text
client/
├── src/
│   ├── components/       # Reusable UI components (Navbar, BlogCard, CommentSection, ProtectedRoute)
│   ├── context/          # React Context providers (AuthContext)
│   ├── hooks/            # Custom application hooks (usePageTitle)
│   ├── pages/            # Page-level views (Home, Login, Signup, Dashboard, Editor, BlogDetails, NotFound)
│   ├── services/         # Axios API configuration instance
│   ├── App.jsx           # Master route matrix and layout setup
│   └── index.css         # Tailwind CSS v4 entry point
├── Dockerfile            # Containerization blueprint for client
├── package.json          # Frontend dependencies and scripts
└── vite.config.js        # Vite build configuration

```

---

## Setup & Installation

### Prerequisites

* Node.js (v18 or higher)
* Running backend API server

### 1. Install Dependencies

Due to React 19 package peer dependencies, use the legacy peer deps flag:

```bash
npm install --legacy-peer-deps

```

### 2. Configure Environment Variables

Create a `.env` file in the `client/` root directory:

```env
VITE_API_URL=http://localhost:5000/DynamicBlogs

```

### 3. Run Development Server

```bash
npm run dev

```

Open your browser and navigate to `http://localhost:5173`.

