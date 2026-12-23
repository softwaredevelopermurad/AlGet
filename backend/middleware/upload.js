// Fayl: backend/middleware/upload.js
// Məhsul şəklini uploads qovluğuna yükləyir
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const ApiError = require('../utils/ApiError');

const dir = path.join(__dirname, '..', 'uploads');
fs.mkdirSync(dir, { recursive: true });
const types = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };

module.exports = multer({
  storage: multer.diskStorage({
    destination: dir,
    filename: (req, file, cb) => cb(null, Date.now() + '-' + Math.round(Math.random() * 1e9) + types[file.mimetype]),
  }),
  limits: { fileSize: 2 * 1024 * 1024 }, // maksimum 2 MB
  fileFilter: (req, file, cb) =>
    types[file.mimetype] ? cb(null, true) : cb(new ApiError(400, 'Yalnız jpg, png, webp')),
});