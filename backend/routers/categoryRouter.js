// Fayl: backend/routers/categoryRouter.js
const router = require('express').Router();
const c = require('../controllers/categoryController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.get('/', c.getAll);
router.post('/', auth, admin, c.create);
router.delete('/:id', auth, admin, c.remove);

module.exports = router;