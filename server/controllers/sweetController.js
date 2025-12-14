// server/controllers/sweetController.js
const Sweet = require('../models/Sweet');

exports.addSweet = async (req, res) => {
  try {
    const { name, price, category, quantity } = req.body;
    const newSweet = new Sweet({ name, price, category, quantity });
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
    if (!sweet) return res.status(404).json({ msg: 'Sweet not found' });
    if (sweet.quantity <= 0) return res.status(400).json({ msg: 'Out of stock' });
    
    sweet.quantity = sweet.quantity - 1;
    await sweet.save();
    res.json(sweet);
  } catch (err) {
    console.error(err.message);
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

exports.searchSweets = async (req, res) => {
  try {
    const { q } = req.query;
    let query = {};
    if (q) query = { name: { $regex: q, $options: 'i' } };
    const sweets = await Sweet.find(query);
    res.json(sweets);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.restockSweet = async (req, res) => {
  try {
    // 1. Get the amount from the request body (default to 1 if missing)
    const { quantity } = req.body;
    const amountToAdd = parseInt(quantity, 10);

    if (isNaN(amountToAdd) || amountToAdd <= 0) {
      return res.status(400).json({ msg: 'Please provide a valid quantity to add' });
    }

    const sweet = await Sweet.findById(req.params.id);
    if (!sweet) return res.status(404).json({ msg: 'Sweet not found' });

    // 2. Add the specific amount
    sweet.quantity += amountToAdd;
    await sweet.save();

    res.json(sweet);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Ensure this is exactly like this
exports.deleteSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findByIdAndDelete(req.params.id);
    if (!sweet) return res.status(404).json({ msg: 'Sweet not found' });
    res.json({ msg: 'Sweet removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};


exports.updateSweet = async (req, res) => {
  try {
    const { name, price, category } = req.body;
    
    // Find and update in one step
    // { new: true } returns the updated document instead of the old one
    const sweet = await Sweet.findByIdAndUpdate(
      req.params.id,
      { name, price, category },
      { new: true }
    );

    if (!sweet) {
      return res.status(404).json({ msg: 'Sweet not found' });
    }

    res.json(sweet);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};