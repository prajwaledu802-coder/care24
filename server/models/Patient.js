const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  age: { type: Number, required: true },
  medicalHistory: { type: [String], default: [] },
  emergencyContact: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);
