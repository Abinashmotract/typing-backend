// server.js
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import typingTestRoutes from './routes/typingTestRoutes.js';
import cors from 'cors';

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// 👉 Middleware
app.use(express.json());

// 👉 Enable CORS for your frontend
app.use(cors({
  origin: 'https://lucent-beijinho-0101f1.netlify.app', // frontend URL
  credentials: true
}));

// 👉 Serve static files (optional)
app.use(express.static('public'));

// 👉 Routes
app.use('/api/auth', authRoutes);
app.use('/api/typing-test', typingTestRoutes);

// 👉 Start server
const PORT = process.env.PORT || 5055;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
