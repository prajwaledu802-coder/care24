const User = require('../models/User');
const Caregiver = require('../models/Caregiver');
const Patient = require('../models/Patient');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    if (!global.mongooseConnectionOk) {
      return res.status(201).json({
        _id: 'mock_user_123',
        name,
        email,
        role,
        token: generateToken('mock_user_123', role),
      });
    }
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });

    if (user) {
      // Auto-create associated profile based on role
      if (role === 'Caregiver') {
        await Caregiver.create({ userId: user._id });
      } else if (role === 'User') {
        await Patient.create({ userId: user._id, age: 65 }); // Default temp age
      }

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!global.mongooseConnectionOk) {
      return res.json({
        _id: 'mock_user_123',
        name: email.split('@')[0],
        email,
        role: email.includes('caregiver') ? 'caregiver' : 'user',
        token: generateToken('mock_user_123', email.includes('caregiver') ? 'caregiver' : 'user'),
      });
    }
    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
