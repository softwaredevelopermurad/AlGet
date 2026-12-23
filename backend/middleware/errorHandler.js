// Fayl: backend/middleware/errorHandler.js
// Bütün xətalar bura gəlir (Express 5 async xətaları özü ötürür)
module.exports = (err, req, res, next) => {
  let status = err.status || 500;
  if (['ValidationError', 'CastError', 'MulterError'].includes(err.name)) status = 400;
  if (['JsonWebTokenError', 'TokenExpiredError'].includes(err.name)) status = 401;
  if (err.code === 11000) status = 409; // təkrar email və ya ad
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Server xətası' : err.message });
};