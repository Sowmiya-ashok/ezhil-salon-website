const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const Staff = require('../models/Staff');
const Service = require('../models/Service');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// Available slots generator
const ALL_TIME_SLOTS = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
  "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
  "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM"
];

// Smart Scheduling endpoint: Get available slots for date & staff
router.get('/available-slots', async (req, res) => {
  try {
    const { date, staffId, serviceId } = req.query;
    if (!date) {
      return res.status(400).json({ message: 'Date parameter is required' });
    }

    let filter = { date, status: { $ne: 'Cancelled' } };
    if (staffId && staffId !== 'any') {
      filter.staff = staffId;
    }

    const existingAppointments = await Appointment.find(filter);
    const bookedSlots = existingAppointments.map(app => app.timeSlot);

    // If "any" staff is selected, check total staff capacity
    if (!staffId || staffId === 'any') {
      const activeStaffCount = await Staff.countDocuments({ active: true }) || 3;
      // Slot is unavailable only if all staff are booked at that time
      const slotCounts = {};
      bookedSlots.forEach(slot => {
        slotCounts[slot] = (slotCounts[slot] || 0) + 1;
      });

      const availableSlots = ALL_TIME_SLOTS.map(slot => ({
        time: slot,
        available: (slotCounts[slot] || 0) < activeStaffCount
      }));

      return res.json({ date, availableSlots });
    }

    // Specific staff member check
    const availableSlots = ALL_TIME_SLOTS.map(slot => ({
      time: slot,
      available: !bookedSlots.includes(slot)
    }));

    res.json({ date, availableSlots });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create Appointment
router.post('/', async (req, res) => {
  try {
    const { customerName, customerPhone, customerEmail, serviceId, packageId, staffId, date, timeSlot, notes, totalAmount, userId } = req.body;

    if (!customerName || !customerPhone || !customerEmail || !date || !timeSlot) {
      return res.status(400).json({ message: 'Missing required appointment fields' });
    }

    // Double booking check
    if (staffId && staffId !== 'any') {
      const conflict = await Appointment.findOne({
        date,
        timeSlot,
        staff: staffId,
        status: { $ne: 'Cancelled' }
      });
      if (conflict) {
        return res.status(400).json({ message: 'Selected time slot is already booked for this staff member.' });
      }
    }

    let serviceName = '';
    let packageName = '';
    let staffName = 'Any Available Specialist';

    if (serviceId) {
      const s = await Service.findById(serviceId);
      if (s) serviceName = s.name;
    }
    if (packageId) {
      const p = await Package.findById(packageId);
      if (p) packageName = p.name;
    }
    if (staffId && staffId !== 'any') {
      const st = await Staff.findById(staffId);
      if (st) staffName = st.name;
    }

    const appointment = new Appointment({
      user: userId || null,
      customerName,
      customerPhone,
      customerEmail,
      service: serviceId || null,
      serviceName,
      package: packageId || null,
      packageName,
      staff: (staffId && staffId !== 'any') ? staffId : null,
      staffName,
      date,
      timeSlot,
      notes,
      totalAmount: totalAmount || 0,
      status: 'Pending'
    });

    await appointment.save();
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Customer: Get user appointments
router.get('/user', verifyToken, async (req, res) => {
  try {
    const appointments = await Appointment.find({
      $or: [
        { user: req.user.id },
        { customerEmail: req.user.email }
      ]
    }).sort({ date: -1, createdAt: -1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Get all appointments
router.get('/admin', verifyAdmin, async (req, res) => {
  try {
    const { status, date } = req.query;
    let filter = {};
    if (status) filter.status = status;
    if (date) filter.date = date;

    const appointments = await Appointment.find(filter)
      .populate('service')
      .populate('staff')
      .sort({ date: -1, timeSlot: 1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin / Customer: Update status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json(appointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Reschedule
router.put('/:id/reschedule', async (req, res) => {
  try {
    const { date, timeSlot } = req.body;
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { date, timeSlot, status: 'Pending' },
      { new: true }
    );
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json(appointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Cancel appointment
router.delete('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: 'Cancelled' },
      { new: true }
    );
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json({ message: 'Appointment cancelled successfully', appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
