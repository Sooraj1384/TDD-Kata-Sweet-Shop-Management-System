// server/controllers/authController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
  try {
    const { username, email, password, role, adminSecret } = req.body;

    let finalRole = 'customer'; // Default role

    // SECURITY CHECK: Only allow 'admin' if the secret matches
    if (role === 'admin') {
      const SECRET_KEY = process.env.ADMIN_SECRET || 'superman'; // Simple key for Kata
      if (adminSecret === SECRET_KEY) {
        finalRole = 'admin';
      } else {
        return res.status(403).json({ msg: 'Invalid Admin Secret Key.' });
      }
    }

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    user = new User({ 
      username, 
      email, 
      password, 
      role: finalRole 
    });

    await user.save();

    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });

    // Send role back to frontend
    res.status(201).json({ token, role: user.role });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid Credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });

    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });

    // Send role back so frontend knows what to show
    res.json({ token, role: user.role });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};