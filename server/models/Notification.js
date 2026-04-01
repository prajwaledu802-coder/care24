const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  displayId: Number,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  type: String, // 'alert', 'booking', 'update', 'review'
  icon: String,
  title: String,
  text: String,
  time: String,
  unread: Boolean
});

module.exports = mongoose.model('Notification', notificationSchema);
