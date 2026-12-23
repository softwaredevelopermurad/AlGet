// Fayl: backend/controllers/orderController.js
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const ApiError = require('../utils/ApiError');

const restore = (items) =>
  Promise.all(items.map((i) => Product.updateOne({ _id: i.product }, { $inc: { stock: i.quantity } })));

// Səbətdən sifariş yaradır
exports.create = async (req, res) => {
  const address = req.body?.address;
  if (!address) throw new ApiError(400, 'Ünvan yazın');
  // Səbəti əvvəlcə boşaldırıq ki, iki dəfə klik iki sifariş yaratmasın
  const cart = await Cart.findOneAndUpdate({ user: req.user._id, 'items.0': { $exists: true } }, { items: [] });
  if (!cart) throw new ApiError(400, 'Səbət boşdur');

  const items = [];
  try {
    for (const { product, quantity } of cart.items) {
      // Stok çatırsa azaldır (yoxlama və azaltma bir əməliyyatdır)
      const p = await Product.findOneAndUpdate(
        { _id: product, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } }
      );
      if (!p) throw new ApiError(400, 'Bəzi məhsullar stokda yoxdur');
      items.push({ product, quantity, name: p.name, price: p.price });
    }
    const total = Math.round(items.reduce((s, i) => s + i.price * i.quantity, 0) * 100) / 100;
    res.status(201).json(await Order.create({ user: req.user._id, items, total, address }));
  } catch (err) {
    // Xəta olsa stoku və səbəti geri qaytarır
    await restore(items);
    await Cart.updateOne({ _id: cart._id }, { items: cart.items });
    throw err;
  }
};

exports.mine = async (req, res) => res.json(await Order.find({ user: req.user._id }).sort('-createdAt'));

exports.getAll = async (req, res) =>
  res.json(await Order.find().populate('user', 'name email').sort('-createdAt'));

exports.setStatus = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) throw new ApiError(404, 'Sifariş tapılmadı');
  if (order.status === 'cancelled') throw new ApiError(400, 'Sifariş ləğv edilib');
  order.status = req.body?.status;
  await order.save();
  if (order.status === 'cancelled') await restore(order.items);
  res.json(order);
};