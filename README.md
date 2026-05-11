# 🚀 Makarand Kulkarni — Portfolio Website

Modern AI-powered personal portfolio website built with React, Tailwind CSS, Express.js, and MongoDB.

## ✨ Features

- **Glassmorphism + Gradient UI** — Modern, premium design aesthetic
- **Dark/Light Mode** — Toggle with system preference detection
- **Animated Particle Background** — Interactive canvas-based particles
- **AI Typing Animation** — Dynamic role cycling in hero section
- **Scroll Reveal Animations** — Framer Motion powered entrance effects
- **Functional Contact Form** — Stored in MongoDB via Express API
- **Floating AI Chatbot** — Chat-style UI (visual only)
- **Animated Stats Counters** — Count-up on scroll
- **Fully Responsive** — Mobile, tablet, and desktop
- **SEO Optimized** — Meta tags, Open Graph, semantic HTML

## 🛠️ Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React, Tailwind CSS v4, Framer Motion |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB (Mongoose)                  |
| Icons     | React Icons                         |
| Toasts    | React Hot Toast                     |
| HTTP      | Axios                               |

## 📁 Project Structure

```
InAmigos/
├── client/              # React frontend (Vite)
│   ├── src/
│   │   ├── components/  # All UI components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── App.jsx      # Main app
│   │   └── index.css    # Tailwind + custom styles
│   └── index.html       # SEO meta tags
├── server/              # Express backend
│   ├── config/db.js     # MongoDB connection
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── middleware/       # Error handler
│   └── server.js        # Entry point
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the repository

```bash
git clone <repo-url>
cd InAmigos
```

### 2. Setup Backend

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI
npm install
npm run dev
```

### 3. Setup Frontend

```bash
cd client
npm install
npm run dev
```

The frontend runs on `http://localhost:3000` and proxies API calls to the backend on port `5000`.

## 🌐 Environment Variables

Create a `.env` file in the `server/` directory:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)

1. Set build command: `npm run build`
2. Set output directory: `dist`
3. Set environment variable for API URL if needed

### Backend (Render/Railway)

1. Set start command: `npm start`
2. Add `MONGO_URI` environment variable
3. Set `PORT` if required by platform

## 📝 API Endpoints

| Method | Endpoint       | Description              |
|--------|----------------|--------------------------|
| POST   | /api/contact   | Submit contact form      |
| GET    | /api/health    | Health check             |

## 📄 License

MIT © Makarand Kulkarni
