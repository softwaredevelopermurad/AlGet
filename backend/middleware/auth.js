// Fayl: backend/middleware/auth.js
// İstifadəçinin daxil olub-olmadığını yoxlayır
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');

module.exports = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) throw new ApiError(401, 'Daxil olun');
  const { id } = jwt.verify(token, process.env.JWT_SECRET);
  req.user = await User.findById(id);
  if (!req.user) throw new ApiError(401, 'İstifadəçi tapılmadı');
  next();
};