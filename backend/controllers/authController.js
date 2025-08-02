// backend/middleware/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

// Only import, do NOT define ErrorResponse here!
const ErrorResponse = require('../utils/errorResponse');

exports.protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new ErrorResponse('Not authorized to access this route', 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('+token');

    if (!user || user.token !== token) {
      return next(new ErrorResponse('Not authorized to access this route', 401));
    }

    req.user = user;
    next();
  } catch (err) {
    return next(new ErrorResponse('Not authorized to access this route', 401));
  }
};

exports.register = async (req, res) => {
  const { username, password } = req.body;
  const userExists = await User.findOne({ username });
  if (userExists) return res.status(400).json({ message: 'User exists' });
  await User.create({ username, password }); // plain password
  res.json({ message: 'User registered' });
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username }).select('+password');
  if (!user) {
    console.log('User not found:', username);
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    console.log('Password mismatch for:', username);
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  // Generate a real JWT token
  const token = generateToken(user._id);

  user.token = token;
  await user.save();

  res.json({ token });
};

exports.list = async (req, res) => {
  const users = await User.find().select('-password -token');
  res.json(users);
};