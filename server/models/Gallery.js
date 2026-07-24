const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['Bridal', 'Hair', 'Makeup', 'Skin', 'Nails', 'Academy', 'BeforeAfter'] },
  image: { type: String, required: true },
  beforeImage: { type: String, default: '' },
  afterImage: { type: String, default: '' },
  description: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Gallery', gallerySchema);
