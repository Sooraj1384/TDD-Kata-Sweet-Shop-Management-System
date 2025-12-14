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

exports.getAllSweets = async (req, res) => {
  try {
    const sweets = await Sweet.find();
    res.json(sweets);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// 2. Search Sweets
exports.searchSweets = async (req, res) => {
  try {
    const { q } = req.query; // Get search term from URL query (e.g., ?q=Apple)
    
    let query = {};
    
    // If a search term exists, search by name (case-insensitive)
    if (q) {
      query = { name: { $regex: q, $options: 'i' } };
    }

    const sweets = await Sweet.find(query);
    res.json(sweets);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};