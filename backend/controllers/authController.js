// Fayl: backend/controllers/authController.js
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const generateToken = require('../utils/generateToken');

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });

exports.register = async (req, res) => {
  const { name, email, password } = req.body; // role götürülmür ki, heç kim özünü admin etməsin
  const user = await User.create({ name, email, password });
  generateToken(res, user._id);
  res.status(201).json(publicUser(user));
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.checkPassword(password))) throw new ApiError(401, 'Email və ya parol səhvdir');
  generateToken(res, user._id);
  res.json(publicUser(user));
};

exports.logout = (req, res) => res.clearCookie('token').json({ message: 'Çıxış edildi' });

exports.me = (req, res) => res.json(publicUser(req.user));