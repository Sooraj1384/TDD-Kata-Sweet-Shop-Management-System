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

exports.purchaseSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findById(req.params.id);

    // 1. Check if sweet exists
    if (!sweet) {
      return res.status(404).json({ msg: 'Sweet not found' });
    }

    // 2. Check stock
    if (sweet.quantity <= 0) {
      return res.status(400).json({ msg: 'Out of stock' });
    }

    // 3. Decrement and Save
    sweet.quantity = sweet.quantity - 1;
    await sweet.save();

    res.json(sweet);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Sweet not found' });
    }
    res.status(500).send('Server Error');
  }
};