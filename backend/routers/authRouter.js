// Fayl: backend/routers/authRouter.js
const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const rateLimit = require('express-rate-limit');
const c = require('../controllers/authController');
const auth = require('../middleware/auth');
const ApiError = require('../utils/ApiError');

// Parol təxmininin qarşısını alır: 15 dəqiqədə 20 cəhd
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 });

const check = (req, res, next) => {
  if (!validationResult(req).isEmpty()) throw new ApiError(400, 'Məlumatlar düzgün deyil');
  next();
};
const email = body('email').isString().isEmail();
const password = body('password').isString().isLength({ min: 6 });

router.post('/register', limiter, body('name').isString().trim().notEmpty(), email, password, check, c.register);
router.post('/login', limiter, email, password, check, c.login);
router.post('/logout', c.logout);
router.get('/me', auth, c.me);

module.exports = router;