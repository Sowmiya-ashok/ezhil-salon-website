const mongoose = require('mongoose');

const academyCourseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  duration: { type: String, required: true },
  fee: { type: Number, required: true },
  level: { type: String, default: 'Beginner to Advanced' },
  certification: { type: String, default: 'Government & ISO Certified Diploma' },
  description: { type: String, required: true },
  modules: [{ type: String }],
  image: { type: String, default: '' },
  upcomingBatch: { type: String, default: '1st & 15th of Every Month' }
}, { timestamps: true });

module.exports = mongoose.model('AcademyCourse', academyCourseSchema);
