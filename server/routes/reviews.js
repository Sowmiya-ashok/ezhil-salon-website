const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const { verifyAdmin, verifyToken } = require('../middleware/auth');

// Get all approved reviews + summary stats
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find({ approved: true }).sort({ createdAt: -1 });
    
    // Calculate stats
    const totalCount = reviews.length;
    const avgRating = totalCount > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalCount).toFixed(1)
      : 5.0;

    res.json({
      reviews,
      stats: {
        totalCount,
        averageRating: parseFloat(avgRating)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Get all reviews (including pending)
router.get('/admin', verifyAdmin, async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Submit review
router.post('/', async (req, res) => {
  try {
    const { name, serviceName, rating, comment, photo, userId } = req.body;
    if (!name || !rating || !comment) {
      return res.status(400).json({ message: 'Name, rating, and comment are required' });
    }

    const review = new Review({
      user: userId || null,
      name,
      serviceName: serviceName || 'Salon Service',
      rating,
      comment,
      photo: photo || '',
      approved: true // Auto approve for instant delight
    });

    await review.save();
    res.status(201).json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Admin: Toggle approval status
router.put('/:id/approve', verifyAdmin, async (req, res) => {
  try {
    const { approved } = req.body;
    const review = await Review.findByIdAndUpdate(req.params.id, { approved }, { new: true });
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Admin: Delete review
router.delete('/:id', verifyAdmin, async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json({ message: 'Review deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
