// Fayl: backend/models/Cart.js
// Hər istifadəçinin bir səbəti var
const mongoose = require('mongoose');

module.exports = mongoose.model('Cart', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items: [{
    _id: false,
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true, min: 1 },
  }],
}, { timestamps: true }));