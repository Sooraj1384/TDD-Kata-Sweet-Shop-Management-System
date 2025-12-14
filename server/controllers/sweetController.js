// server/controllers/sweetController.js
const Sweet = require('../models/Sweet');

exports.addSweet = async (req, res) => {
  try {
    const { name, price, category, quantity } = req.body;

    // Create and save the new sweet
    const newSweet = new Sweet({
      name,
      price,
      category,
      quantity
    });

    const sweet = await newSweet.save();
    res.status(201).json(sweet);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};