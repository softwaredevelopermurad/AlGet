// Fayl: backend/models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false }, // sorğularda qaytarılmır
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
}, { timestamps: true });

// Saxlamazdan əvvəl parolu şifrələyir (hash)
userSchema.pre('save', async function () {
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 10);
});

// Girişdə parolu yoxlayır
userSchema.methods.checkPassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

module.exports = mongoose.model('User', userSchema);