// Fayl: backend/controllers/categoryController.js
const Category = require('../models/Category');
const Product = require('../models/Product');
const ApiError = require('../utils/ApiError');

exports.getAll = async (req, res) => res.json(await Category.find().sort('name'));

exports.create = async (req, res) => res.status(201).json(await Category.create({ name: req.body?.name }));

exports.remove = async (req, res) => {
  // İçində məhsul olan kateqoriya silinmir
  if (await Product.exists({ category: req.params.id })) throw new ApiError(400, 'Kateqoriyada məhsul var');
  if (!(await Category.findByIdAndDelete(req.params.id))) throw new ApiError(404, 'Tapılmadı');
  res.json({ message: 'Silindi' });
};