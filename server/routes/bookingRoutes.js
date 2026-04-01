const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, async (req, res) => {
  try {
    const { caregiverId, service, date, time, duration, amount, caregiverName } = req.body;
    const booking = await Booking.create({
      displayId: 'BK' + Math.floor(Math.random() * 90000 + 10000),
      userId: req.user._id,
      caregiverId,
      service,
      date,
      time,
      duration,
      amount,
      status: 'upcoming',
      caregiver: caregiverName
    });
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', protect, async (req, res) => {
  try {
    if (!global.mongooseConnectionOk) {
      return res.json([
        { displayId: 'BK001', service: 'Companion Care', status: 'active', date: '2025-01-25', time: '09:00', duration: '8 hrs', amount: 4000, caregiver: 'Priya Shetty' },
        { displayId: 'BK002', service: 'Medical Care', status: 'completed', date: '2025-01-20', time: '10:00', duration: '6 hrs', amount: 3300, caregiver: 'Anjali Nair' },
        { displayId: 'BK003', service: 'Physiotherapy', status: 'upcoming', date: '2025-01-28', time: '08:00', duration: '2 hrs', amount: 800, caregiver: 'Kavitha Menon' }
      ]);
    }
    const bookings = await Booking.find({ userId: req.user._id });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch('/:id/status', protect, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if(booking) {
      res.json(booking);
    } else {
      res.status(404).json({ message: "Not found" });
    }
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
