// Fayl: backend/controllers/cartController.js
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const ApiError = require('../utils/ApiError');

// Səbəti tapır, yoxdursa yaradır
const findCart = async (user) => (await Cart.findOne({ user })) || Cart.create({ user, items: [] });
const send = async (res, cart) => res.json(await cart.populate('items.product', 'name price image stock'));

exports.get = async (req, res) => send(res, await findCart(req.user._id));

// Əlavə etmək və sayı dəyişmək: { productId, quantity }
exports.setItem = async (req, res) => {
  const { productId, quantity = 1 } = req.body || {};
  const qty = Number(quantity);
  if (!Number.isInteger(qty) || qty < 1) throw new ApiError(400, 'Say düzgün deyil');
  const product = await Product.findById(productId);
  if (!product) throw new ApiError(404, 'Məhsul tapılmadı');
  if (qty > product.stock) throw new ApiError(400, 'Stokda kifayət qədər yoxdur');

  const cart = await findCart(req.user._id);
  const item = cart.items.find((i) => i.product.equals(product._id));
  if (item) item.quantity = qty;
  else cart.items.push({ product: product._id, quantity: qty });
  await cart.save();
  await send(res, cart);
};

exports.removeItem = async (req, res) => {
  const cart = await findCart(req.user._id);
  cart.items = cart.items.filter((i) => String(i.product) !== req.params.productId);
  await cart.save();
  await send(res, cart);
};