// Fayl: backend/routers/productRouter.js
const router = require('express').Router();
const c = require('../controllers/productController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const upload = require('../middleware/upload');

router.get('/', c.getAll);
router.get('/:id', c.getOne);
router.post('/', auth, admin, upload.single('image'), c.create);
router.put('/:id', auth, admin, upload.single('image'), c.update);
router.delete('/:id', auth, admin, c.remove);

module.exports = router;