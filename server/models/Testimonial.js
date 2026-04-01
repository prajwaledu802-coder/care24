const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  name: String,
  city: String,
  text: String,
  rating: Number,
  avatar: String,
  relation: String
});

module.exports = mongoose.model('Testimonial', testimonialSchema);
