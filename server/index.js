const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Database Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ezhil_salon';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB (Ezhil Salon Database)'))
  .catch(err => {
    console.warn('⚠️ MongoDB connection warning:', err.message);
    console.warn('Backend API will run with in-memory Mongo / mock handlers if DB is offline.');
  });

// Routes Import
const authRoutes = require('./routes/auth');
const servicesRoutes = require('./routes/services');
const packagesRoutes = require('./routes/packages');
const galleryRoutes = require('./routes/gallery');
const offersRoutes = require('./routes/offers');
const staffRoutes = require('./routes/staff');
const academyRoutes = require('./routes/academy');
const appointmentsRoutes = require('./routes/appointments');
const reviewsRoutes = require('./routes/reviews');
const notificationsRoutes = require('./routes/notifications');
const uploadRoutes = require('./routes/upload');
const aiRoutes = require('./routes/ai');

// API Mounts
app.use('/api/auth', authRoutes);
app.use('/api/services', servicesRoutes);
app.use('/api/packages', packagesRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/offers', offersRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/academy', academyRoutes);
app.use('/api/appointments', appointmentsRoutes);
app.use('/api/reviews', reviewsRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/ai', aiRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    app: "Ezhil Women's Salon & Academy API",
    location: "Mahabalipuram, Tamil Nadu",
    timestamp: new Date()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

app.listen(PORT, () => {
  console.log(`🚀 Ezhil Salon Backend Server running on http://localhost:${PORT}`);
});
