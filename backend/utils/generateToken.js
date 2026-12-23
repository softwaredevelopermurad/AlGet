// Fayl: backend/utils/generateToken.js
const jwt = require('jsonwebtoken');

// JWT yaradıb httpOnly cookie-yə yazır (JavaScript onu oxuya bilmir)
module.exports = (res, userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};