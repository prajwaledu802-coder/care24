const express = require('express');
const router = express.Router();
const Caregiver = require('../models/Caregiver');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Get all caregivers (Public, used for landing page and find caregivers)
router.get('/', async (req, res) => {
  try {
    if (!global.mongooseConnectionOk) {
      return res.json([
        { _id: 'cg1', name: 'Priya Shetty', role: 'Certified Elder Care Specialist', experience: '6 years', rating: 4.9, reviews: 127, trust: 9.8, available: true, skills: ['ICU Trained', 'Dementia Care', 'Physiotherapy'], location: 'Koramangala, Bengaluru', price: 500, completedCases: 89, avatar: 'PS' },
        { _id: 'cg2', name: 'Anjali Nair', role: 'Registered Nurse & Companion', experience: '8 years', rating: 4.8, reviews: 203, trust: 9.6, available: true, skills: ['Post-Surgery', 'Wound Care', 'Medication Management'], location: 'HSR Layout, Bengaluru', price: 550, completedCases: 134, avatar: 'AN' },
        { _id: 'cg3', name: 'Dr. Meena Rao', role: 'Geriatric Care Expert', experience: '12 years', rating: 5.0, reviews: 89, trust: 9.9, available: false, skills: ['Palliative Care', "Alzheimer's", 'Diabetes Management'], location: 'Jayanagar, Bengaluru', price: 800, completedCases: 201, avatar: 'MR' },
        { _id: 'cg4', name: 'Kavitha Menon', role: 'Home Health Aide', experience: '4 years', rating: 4.7, reviews: 56, trust: 9.2, available: true, skills: ['Personal Hygiene', 'Meal Prep', 'Mobility Assistance'], location: 'Whitefield, Bengaluru', price: 400, completedCases: 67, avatar: 'KM' }
      ]);
    }
    const caregivers = await Caregiver.find({});
    res.json(caregivers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/verify', protect, adminOnly, async (req, res) => {
  const { caregiverId } = req.body;
  const caregiver = await Caregiver.findById(caregiverId);
  if (caregiver) {
    caregiver.verified = true;
    await caregiver.save();
    res.json({ message: 'Caregiver verified' });
  } else {
    res.status(404).json({ message: 'Caregiver not found' });
  }
});

module.exports = router;
