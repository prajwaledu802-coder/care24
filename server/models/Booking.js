const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  displayId: String,  // BK001
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  caregiverId: { type: mongoose.Schema.Types.ObjectId, ref: 'Caregiver' },
  service: String,
  status: { type: String, enum: ['upcoming', 'active', 'completed', 'cancelled'] },
  date: String,
  time: String,
  duration: String,
  amount: Number,
  caregiver: String // The name of the caregiver, cached for easy joinless rendering
});

module.exports = mongoose.model('Booking', bookingSchema);
