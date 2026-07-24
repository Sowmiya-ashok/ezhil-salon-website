const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, default: 'Bridal' },
  description: { type: String, required: true },
  includedServices: [{ type: String, required: true }],
  duration: { type: Number, required: true }, // minutes
  originalPrice: { type: Number, required: true },
  packagePrice: { type: Number, required: true },
  popular: { type: Boolean, default: false },
  image: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Package', packageSchema);
