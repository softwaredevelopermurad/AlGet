// Fayl: backend/routers/cartRouter.js
const router = require('express').Router();
const c = require('../controllers/cartController');

router.use(require('../middleware/auth')); // səbət yalnız daxil olanlar üçün
router.get('/', c.get);
router.post('/', c.setItem);
router.delete('/:productId', c.removeItem);

module.exports = router;