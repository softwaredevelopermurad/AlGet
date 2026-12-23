// Fayl: backend/controllers/productController.js
const Product = require('../models/Product');
const ApiError = require('../utils/ApiError');

// Yalnız icazəli sahələri götürür
const pick = (req) => {
  const data = {};
  for (const key of ['name', 'description', 'price', 'stock', 'category']) {
    if (req.body?.[key] !== undefined) data[key] = req.body[key];
  }
  if (req.file) data.image = `/uploads/${req.file.filename}`;
  return data;
};

// Kataloq + axtarış: ?search=&category=&minPrice=&maxPrice=&page=
exports.getAll = async (req, res) => {
  const { search, category, minPrice, maxPrice } = req.query;
  const filter = {};
  // Xüsusi simvollar zərərsizləşdirilir
  if (search) filter.name = { $regex: String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (category) filter.category = String(category);
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = 12;
  const [products, count] = await Promise.all([
    Product.find(filter).populate('category', 'name').sort('-createdAt').skip((page - 1) * limit).limit(limit),
    Product.countDocuments(filter),
  ]);
  res.json({ products, page, pages: Math.ceil(count / limit), count });
};

exports.getOne = async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category', 'name');
  if (!product) throw new ApiError(404, 'Məhsul tapılmadı');
  res.json(product);
};

exports.create = async (req, res) => res.status(201).json(await Product.create(pick(req)));

exports.update = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, pick(req), { returnDocument: 'after', runValidators: true });
  if (!product) throw new ApiError(404, 'Məhsul tapılmadı');
  res.json(product);
};

exports.remove = async (req, res) => {
  if (!(await Product.findByIdAndDelete(req.params.id))) throw new ApiError(404, 'Məhsul tapılmadı');
  res.json({ message: 'Silindi' });
};