// Fayl: backend/scripts/seed.js
// İlk admin və test məhsulu yaradır: npm run seed
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', 'config', '.env') });
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');

(async () => {
  await connectDB();
  const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;
  if (!(await User.exists({ email }))) await User.create({ name: 'Admin', email, password, role: 'admin' });

  const category = (await Category.findOne({ name: 'Elektronika' })) || (await Category.create({ name: 'Elektronika' }));
  if (!(await Product.exists({ name: 'Qulaqlıq' }))) {
    await Product.create({ name: 'Qulaqlıq', price: 49.9, stock: 20, category: category._id });
  }
  console.log('Hazırdır');
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });