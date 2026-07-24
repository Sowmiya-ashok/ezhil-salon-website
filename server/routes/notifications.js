const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');
const { verifyAdmin, verifyToken } = require('../middleware/auth');

// Get notifications for logged-in user or global announcements
router.get('/', async (req, res) => {
  try {
    const userId = req.query.userId;
    let filter = { $or: [{ user: null }] };
    if (userId) filter.$or.push({ user: userId });

    const notifications = await Notification.find(filter).sort({ createdAt: -1 }).limit(20);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Send announcement / notification
router.post('/send', verifyAdmin, async (req, res) => {
  try {
    const { title, message, type, userId } = req.body;
    if (!title || !message) {
      return res.status(400).json({ message: 'Title and message are required' });
    }

    const notification = new Notification({
      title,
      message,
      type: type || 'announcement',
      user: userId || null
    });

    await notification.save();
    res.status(201).json(notification);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Mark notification read
router.put('/:id/read', async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    res.json(notification);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
