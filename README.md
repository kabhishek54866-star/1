# 🚀 Full-Stack Personal Portfolio

A modern, responsive portfolio website built as a **full-stack application** to showcase projects, skills, and professional experience. Designed with premium aesthetics, smooth animations, and a robust backend API.

![Tech Stack](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

---

## ✨ Features

### Frontend
- **Modern Design** — Dark theme with glassmorphism, gradient accents, and micro-animations
- **Responsive Layout** — Fully responsive across all devices (mobile, tablet, desktop)
- **Smooth Animations** — Powered by Framer Motion for scroll-triggered transitions
- **Dynamic Content** — Projects and skills fetched from backend API
- **Contact Form** — Working form with validation and API submission
- **SEO Optimized** — Proper meta tags, semantic HTML, and heading structure

### Backend
- **RESTful API** — Clean Express.js routes for projects, skills, and contacts
- **MongoDB Integration** — Mongoose ODM with proper schemas and validation
- **CORS Configured** — Secure cross-origin resource sharing
- **Request Logging** — Built-in middleware for monitoring
- **Health Check** — `/api/health` endpoint for uptime monitoring
- **Error Handling** — Centralized error handling middleware

---

## 🏗️ Architecture

```
portfolio/
├── frontend/              # React + Vite (Frontend)
│   ├── src/
│   │   ├── components/    # React components (Navbar, Hero, About, Skills, Projects, Contact, Footer)
│   │   ├── api.js         # API utility module
│   │   ├── App.jsx        # Main application
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Design system & global styles
│   ├── vercel.json        # Vercel deployment config
│   └── package.json
├── models/                # Mongoose models
│   ├── Project.js
│   ├── Skill.js
│   └── Contact.js
├── index.js               # Express server entry point
├── seed.js                # Database seeding script
├── package.json           # Backend dependencies
└── README.md
```

---

## 🛠️ Tech Stack

| Layer      | Technology                              |
|------------|----------------------------------------|
| Frontend   | React 19, Vite, Framer Motion, CSS3    |
| Backend    | Node.js, Express.js                     |
| Database   | MongoDB, Mongoose ODM                   |
| Styling    | Vanilla CSS, Glassmorphism, Gradients   |
| Animations | Framer Motion, CSS Keyframes            |
| Icons      | React Icons (Simple Icons, Heroicons)   |
| Hosting    | Vercel (frontend), Render (backend)     |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm

### Backend Setup
```bash
# Install dependencies
npm install

# Create .env file
echo "PORT=5000" > .env
echo "MONGO_URI=mongodb://127.0.0.1:27017/portfolio" >> .env

# Seed the database
npm run seed

# Start the server
npm start
```

### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:5000" > .env

# Start dev server
npm run dev
```

---

## 📡 API Endpoints

| Method | Endpoint         | Description                |
|--------|-----------------|----------------------------|
| GET    | `/api/health`   | Health check               |
| GET    | `/api/projects` | Get all projects           |
| GET    | `/api/skills`   | Get all skills             |
| POST   | `/api/contact`  | Submit contact form        |
| GET    | `/api/contacts` | Get all contact submissions|

---

## 🌐 Deployment

### Frontend → Vercel
1. Push code to GitHub
2. Connect repo to [Vercel](https://vercel.com)
3. Set `VITE_API_URL` env variable to your Render backend URL
4. Deploy

### Backend → Render
1. Push code to GitHub
2. Create Web Service on [Render](https://render.com)
3. Set build command: `npm install`
4. Set start command: `node index.js`
5. Add `MONGO_URI` and `FRONTEND_URL` env variables
6. Deploy

### Database → MongoDB Atlas
1. Create free cluster at [MongoDB Atlas](https://mongodb.com/atlas)
2. Whitelist IP `0.0.0.0/0`
3. Get connection string and add to Render env vars

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using React, Express, and MongoDB
