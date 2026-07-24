const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  customerEmail: { type: String, required: true },
  service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service' },
  serviceName: { type: String, default: '' },
  package: { type: mongoose.Schema.Types.ObjectId, ref: 'Package' },
  packageName: { type: String, default: '' },
  staff: { type: mongoose.Schema.Types.ObjectId, ref: 'Staff' },
  staffName: { type: String, default: 'Any Available Specialist' },
  date: { type: String, required: true }, // YYYY-MM-DD
  timeSlot: { type: String, required: true }, // e.g. "10:00 AM"
  duration: { type: Number, default: 60 }, // minutes
  status: { type: String, enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'], default: 'Pending' },
  notes: { type: String, default: '' },
  totalAmount: { type: Number, default: 0 }
}, { timestamps: true });

appointmentSchema.index({ date: 1, timeSlot: 1, staff: 1 });

module.exports = mongoose.model('Appointment', appointmentSchema);
