// Fayl: backend/middleware/admin.js
// auth-dan sonra işləyir: yalnız admin keçə bilər
const ApiError = require('../utils/ApiError');

module.exports = (req, res, next) => {
  if (req.user.role !== 'admin') throw new ApiError(403, 'İcazə yoxdur');
  next();
};