import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db";
dotenv.config();
connectDB();

// Import routes
import authRoutes from './routes/authRoutes';
import appointmentRoutes from './routes/appointmentRoutes';
import serviceRoutes from './routes/serviceRoutes';

// Import models for seeding
import { User } from './models/User';
import { Service } from './models/Service';

async function startServer() {
  const app = express();
const PORT = Number(process.env.PORT) || 5000;  // Middleware

  app.use(cors());
  app.use(express.json());


  // --- مسار المساعد الطبي (AI Chat) ---
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
     if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message is required" });
    }


    const msg = message.toLowerCase();

let aiText = "مش واضح، ممكن توضّح أكثر؟";

if (msg.includes("hello") || msg.includes("hi")) {
  aiText = "أهلاً 👋 كيف فيني أساعدك؟";
}

else if (msg.includes("pain") || msg.includes("وجع")) {
  aiText = "وين الألم بالضبط؟ صفلي الأعراض.";
}

else if (msg.includes("appointment") || msg.includes("موعد")) {
  aiText = "تقدر تحجز موعد من صفحة المواعيد.";
}

else if (msg.includes("doctor") || msg.includes("طبيب")) {
  aiText = "أي تخصص بدك؟ بقدر أساعدك تختار.";
}

    return res.json({ reply: aiText });
  } catch (error: any) {
    console.error("AI Error:", error);
    return res.status(500).json({
      error: error?.message || "فشل المساعد الطبي في معالجة طلبك",
    });
  }
});
  // API Routes
  app.use('/api/login', authRoutes);
  app.use('/api/appointments', appointmentRoutes);
  app.use('/api/services', serviceRoutes);

  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "ok", 
      database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' 
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

async function seedData() {
  try {
    const doctorEmail = 'doctor@physiocare.com';
    const existingDoctor = await User.findOne({ email: doctorEmail });
    if (!existingDoctor) {
      await User.create({
        email: doctorEmail,
        password: '123456',
        name: 'Dr. Ahmad',
        role: 'doctor'
      });
      console.log('Seed: Doctor user created');
    }

    const servicesCount = await Service.countDocuments();
    if (servicesCount === 0) {
      const initialServices = [
        { title: 'Manual Therapy', description: 'Hands-on techniques to mobilize joints and soft tissues.', icon: 'Activity' },
        { title: 'Sports Rehabilitation', description: 'Specialized programs for athletes to return to peak performance.', icon: 'Stethoscope' },
        { title: 'Post-Surgery Recovery', description: 'Guided recovery plans after orthopedic surgeries.', icon: 'HeartPulse' },
        { title: 'Chronic Pain Management', description: 'Long-term strategies for managing persistent pain conditions.', icon: 'Brain' },
      ];
      await Service.insertMany(initialServices);
      console.log('Seed: Initial services created');
    }
  } catch (err) {
    console.error('Seeding error:', err);
  }
}

startServer();