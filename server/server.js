require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const caregiverRoutes = require('./routes/caregiverRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const aiRoutes = require('./routes/aiRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/caregivers', caregiverRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api', aiRoutes); // Contains /chat
app.use('/api/dashboard', dashboardRoutes); // Contains /testimonials, /notifications

// Serve the user's HTML directly
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../care24.html'));
});

// Database Connection
global.mongooseConnectionOk = false;

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    
    mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log('Connected to MongoDB');
        global.mongooseConnectionOk = true;
    }).catch(err => {
        console.error('MongoDB connection error, proceeding with mock data endpoints fallback.');
    });
});
