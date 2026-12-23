// Fayl: backend/routers/orderRouter.js
const router = require('express').Router();
const c = require('../controllers/orderController');
const admin = require('../middleware/admin');

router.use(require('../middleware/auth'));
router.post('/', c.create);
router.get('/my', c.mine);
router.get('/', admin, c.getAll);
router.put('/:id/status', admin, c.setStatus);

module.exports = router;