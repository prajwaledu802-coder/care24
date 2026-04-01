const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json([
    { id: 1, name: "24/7 Nursing Care", description: "Round-the-clock medical assistance by certified nurses." },
    { id: 2, name: "Companionship", description: "Emotional support and assistance with daily activities." },
    { id: 3, name: "Physiotherapy", description: "In-home rehabilitation and physical therapy." },
    { id: 4, name: "Emergency Response", description: "Immediate medical response and care support." }
  ]);
});

module.exports = router;
