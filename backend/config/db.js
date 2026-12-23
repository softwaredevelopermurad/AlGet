// Fayl: backend/config/db.js
// MongoDB-yə qoşulma
const mongoose = require('mongoose');

module.exports = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB qoşuldu');
};