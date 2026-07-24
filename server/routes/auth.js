const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Admin = require('../models/Admin');
const { verifyToken } = require('../middleware/auth');

const JWT_SECRET = process.env.JWT_SECRET || 'ezhil_salon_super_secret_jwt_key_2026';

// Customer Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password || !phone) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const user = new User({ name, email, password, phone });
    await user.save();

    const token = jwt.sign({ id: user._id, email: user.email, role: 'customer' }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone, role: 'customer' }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Customer Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id, email: user.email, role: 'customer' }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone, role: 'customer' }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin Login
router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Admin email and password required' });
    }

    let admin = await Admin.findOne({ email });
    if (!admin) {
      // Default fallback check for initial admin login if seed was not run yet
      if (email === 'admin@ezhilsalon.com' && password === 'admin123') {
        admin = new Admin({
          name: 'Ezhil Owner',
          email: 'admin@ezhilsalon.com',
          password: 'admin123',
          role: 'admin'
        });
        await admin.save();
      } else {
        return res.status(400).json({ message: 'Invalid admin credentials' });
      }
    } else {
      const isMatch = await admin.comparePassword(password);
      if (!isMatch) {
        return res.status(400).json({ message: 'Invalid admin credentials' });
      }
    }

    const token = jwt.sign({ id: admin._id, email: admin.email, role: 'admin', isAdmin: true }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      admin: { id: admin._id, name: admin.name, email: admin.email, role: 'admin' }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get Current User Profile
router.get('/me', verifyToken, async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const admin = await Admin.findById(req.user.id).select('-password');
      return res.json({ user: admin, role: 'admin' });
    }
    const user = await User.findById(req.user.id).select('-password').populate('favorites');
    res.json({ user, role: 'customer' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
