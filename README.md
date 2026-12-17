# ✍️ My Blog — Full-Stack Blog Platform

A full-stack blog platform where users can sign up, log in, write posts with images, and comment on each other's stories. Built to practice real-world backend skills: authentication, a relational database, protected APIs, and ownership-based permissions.

## 🌐 Live Demo: https://blog-platform-1-2ijk.onrender.com

---

## Features

- 🔐 **Authentication** — signup and login with JWT tokens, passwords hashed with bcrypt
- 📝 **Posts** — create, read, edit, and delete posts, each with an optional cover image
- 💬 **Comments** — logged-in users can comment on any post and delete their own comments
- 🛡️ **Ownership permissions** — only a post's author (or an admin) can edit or delete it, enforced on the backend
- 🚧 **Protected routes** — logged-out users are redirected to login on the frontend, and blocked by middleware on the backend
- 📱 **Responsive design** — works on desktop, tablet, and phone
- ⏳ **Loading, empty, and error states** — inline messages instead of browser alerts

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router, Axios, custom CSS |
| Backend | Node.js, Express |
| Database | PostgreSQL (hosted on Neon) |
| ORM | Prisma |
| Auth | JWT, bcryptjs |

---

## Screenshots

### Home
![Home page](./screenshots/home.png)

### Post Detail
![Post detail](./screenshots/post.png)

### Login
![Login](./screenshots/login.png)

### Create Post
![Create post](./screenshots/create-post.png)

### Mobile
![Mobile view](./screenshots/mobile.png)

---

## Database Design

Three related tables:

- **User** — id, name, email (unique), hashed password, role, createdAt
- **Post** — id, title, content, imageUrl, authorId → User, createdAt, updatedAt
- **Comment** — id, content, postId → Post, userId → User, createdAt

One user has many posts and many comments, and one post has many comments (one-to-many relationships through foreign keys).

---

## API Endpoints

| Action | Method | Endpoint | Auth required |
|---|---|---|---|
| Sign up | POST | `/api/signup` | No |
| Log in | POST | `/api/login` | No |
| Get all posts | GET | `/api/posts` | No |
| Get one post (with comments) | GET | `/api/posts/:id` | No |
| Create a post | POST | `/api/posts` | Yes |
| Edit a post | PUT | `/api/posts/:id` | Yes (author or admin) |
| Delete a post | DELETE | `/api/posts/:id` | Yes (author or admin) |
| Add a comment | POST | `/api/posts/:id/comments` | Yes |
| Delete a comment | DELETE | `/api/comments/:id` | Yes (author or admin) |

Protected routes expect an `Authorization: Bearer <token>` header.

---

## Getting Started

### Prerequisites
- Node.js
- A PostgreSQL database (for example a free one from [Neon](https://neon.tech))

### 1. Clone the repository

```bash
git clone https://github.com/saniya-khan2005/blog-platform.git
cd blog-platform
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `backend/.env` file:

```
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="any_long_random_text"
```

Create the database tables and start the server:

```bash
npx prisma migrate dev
npm run dev
```

The API runs on `http://localhost:5000`.

### 3. Set up the frontend

In a second terminal:

```bash
cd frontend
npm install
```

Create a `frontend/.env` file:

```
VITE_API_URL=http://localhost:5000
```

Start the app:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Security Notes

- Passwords are hashed with bcrypt and never stored in plain text
- Login errors use one generic message, so attackers can't tell whether the email or the password was wrong
- A post's author is taken from the verified JWT, not from data the client sends
- Secrets live in `.env` files that are excluded from Git

---

## Known Limitations

- Images are added by URL, not uploaded as files
- Hosted on free tiers, so the first request after a period of inactivity can take up to a minute while the server and database wake up

---

## What I Learned

- Designing a relational schema and managing it with Prisma migrations
- Implementing JWT authentication and writing reusable auth middleware
- Enforcing authorization on the server, not only in the UI
- Building a multi-page React app with routing, protected routes, and shared state in localStorage
- Debugging real issues across the full stack: CORS, environment variables, and the difference between development and production setups

---

## Author

**Saniya Khan**
[GitHub](https://github.com/saniya-khan2005) • [LinkedIn](www.linkedin.com/in/saniya-khan-4593aa2b7)
