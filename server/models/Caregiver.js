const mongoose = require('mongoose');

const caregiverSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  role: String,
  experience: String,
  rating: Number,
  reviews: Number,
  trust: Number,
  available: Boolean,
  skills: [String],
  location: String,
  price: Number,
  completedCases: Number,
  avatar: String
});

module.exports = mongoose.model('Caregiver', caregiverSchema);
