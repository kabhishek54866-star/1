import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import Project from './models/Project.js';
import Skill from './models/Skill.js';
import Contact from './models/Contact.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- middleware ---
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:4173',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // allow requests with no origin (mobile apps, curl, etc)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // allow all in development; tighten for production
    }
  },
  credentials: true
}));
app.use(express.json());

// simple request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} | ${req.method} ${req.url}`);
  next();
});

// --- database ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ connected to mongodb'))
  .catch(err => console.log('❌ mongodb error:', err));

// --- routes ---

// health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// get all projects
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ featured: -1 });
    res.json(projects);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: 'failed to fetch projects' });
  }
});

// get all skills
app.get('/api/skills', async (req, res) => {
  try {
    const skills = await Skill.find().sort({ category: 1, proficiency: -1 });
    res.json(skills);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: 'failed to fetch skills' });
  }
});

// submit contact form
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ msg: 'all fields are required' });
    }

    // basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ msg: 'invalid email format' });
    }

    const contact = new Contact({ name, email, message });
    await contact.save();

    res.status(201).json({ msg: 'message sent successfully!' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: 'failed to send message' });
  }
});

// get all contact submissions (for admin)
app.get('/api/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: 'failed to fetch contacts' });
  }
});

// --- error handling ---
app.use((err, req, res, next) => {
  console.error('unhandled error:', err);
  res.status(500).json({ msg: 'internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ msg: 'route not found' });
});

app.listen(PORT, () => console.log(`🚀 server running on port ${PORT}`));
