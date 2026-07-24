const express = require('express');
const router = express.Router();
const multer = require('multer');
const cloudinary = require('cloudinary').v2;

// Multer memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Configure Cloudinary if credentials provided
if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_CLOUD_NAME !== 'demo') {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });
}

router.post('/', upload.single('image'), async (req, res) => {
  try {
    if (!req.file && !req.body.imageBase64) {
      return res.status(400).json({ message: 'No image provided' });
    }

    // Check if Cloudinary is configured
    if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_CLOUD_NAME !== 'demo') {
      const b64 = Buffer.from(req.file ? req.file.buffer : req.body.imageBase64, 'base64').toString('base64');
      const dataURI = 'data:' + (req.file ? req.file.mimetype : 'image/jpeg') + ';base64,' + b64;
      
      const result = await cloudinary.uploader.upload(dataURI, {
        folder: 'ezhil_salon'
      });

      return res.json({ url: result.secure_url });
    }

    // High quality sample unspash image fallback for development
    const sampleImages = [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80"
    ];
    const randomUrl = sampleImages[Math.floor(Math.random() * sampleImages.length)];

    res.json({ url: randomUrl });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
