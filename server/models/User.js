// server/models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // NEW: Add role field, default is 'customer'
  role: { type: String, enum: ['customer', 'admin'], default: 'customer' }
});

UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

// Use mongoose.models to prevent overwrite error in tests
module.exports = mongoose.models.User || mongoose.model('User', UserSchema);