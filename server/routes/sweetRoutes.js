// server/routes/sweetRoutes.js
const express = require('express');
const router = express.Router();
const sweetController = require('../controllers/sweetController');
const auth = require('../middleware/auth');

// @route   GET api/sweets/search
// @desc    Search sweets
// @access  Public
router.get('/search', sweetController.searchSweets);

// @route   GET api/sweets
// @desc    Get all sweets
// @access  Public
router.get('/', sweetController.getAllSweets);

// @route   POST api/sweets
// @desc    Add a new sweet
// @access  Private (Protected)
router.post('/', auth, sweetController.addSweet);

// @route   POST api/sweets/:id/purchase
// @desc    Purchase a sweet
// @access  Private (Protected)
router.post('/:id/purchase', auth, sweetController.purchaseSweet);

module.exports = router;