const express = require('express');
const router = express.Router();
const Testimonial = require('../models/Testimonial');
const Notification = require('../models/Notification');
const { protect } = require('../middleware/authMiddleware');

router.get('/testimonials', async (req, res) => {
  try {
    if (!global.mongooseConnectionOk) {
      return res.json([
        { name: 'Suresh Kumar', city: 'Bengaluru', text: 'Care24 gave us the peace of mind we desperately needed. My mother is happy, healthy, and well-cared for. The caregiver Priya feels like family now.', rating: 5, avatar: 'SK', relation: 'Son of 78-year-old patient' },
        { name: 'Deepa Krishnan', city: 'Mumbai', text: 'After months of struggling to find reliable help, Care24 matched us with the perfect caregiver in 10 minutes. The trust score system is genius.', rating: 5, avatar: 'DK', relation: 'Daughter of 82-year-old' },
        { name: 'Ramesh Iyer', city: 'Chennai', text: 'The real-time tracking is what sold me. I can see exactly when the caregiver arrives and what tasks are completed. Absolute transparency.', rating: 5, avatar: 'RI', relation: 'Family member' },
        { name: 'Lakshmi Patel', city: 'Hyderabad', text: 'My 85-year-old father loves the companion chat feature. He talks to it every evening and his mood has improved dramatically.', rating: 5, avatar: 'LP', relation: 'Daughter' },
        { name: 'Vijay Nambiar', city: 'Kochi', text: "Emergency alert at 3 AM saved my grandfather's life. Care24 notified us immediately. I cannot put a price on that kind of service.", rating: 5, avatar: 'VN', relation: 'Grandson' },
        { name: 'Anita Mehta', city: 'Pune', text: 'From booking to billing, everything is transparent. No hidden charges, no surprises. Finally a healthcare service I can trust completely.', rating: 5, avatar: 'AM', relation: 'Wife of patient' }
      ]);
    }
    const data = await Testimonial.find({});
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/notifications', protect, async (req, res) => {
  try {
    if (!global.mongooseConnectionOk) {
      return res.json([
        { displayId: 1, type: 'alert', icon: '🚨', title: 'Medication Reminder', text: "Mr. Sharma's 8 PM insulin dose in 30 minutes", time: '5 min ago', unread: true },
        { displayId: 2, type: 'booking', icon: '📅', title: 'Booking Confirmed', text: 'Priya Shetty confirmed for Jan 25, 9:00 AM', time: '2 hr ago', unread: true },
        { displayId: 3, type: 'update', icon: '✅', title: 'Care Update', text: 'Morning walk and breakfast completed', time: '4 hr ago', unread: false },
        { displayId: 4, type: 'review', icon: '⭐', title: 'New Rating', text: 'Anjali Nair received a 5-star review from you', time: 'Yesterday', unread: false },
        { displayId: 5, type: 'alert', icon: '💊', title: 'Weekly Report Ready', text: "Mr. Sharma's health summary for this week is ready", time: '2 days ago', unread: false }
      ]);
    }
    const data = await Notification.find({ userId: req.user._id });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
