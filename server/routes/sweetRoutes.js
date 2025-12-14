// server/routes/sweetRoutes.js
const express = require('express');
const router = express.Router();
const sweetController = require('../controllers/sweetController');
const auth = require('../middleware/auth');

// @route   POST api/sweets
// @desc    Add a new sweet
// @access  Private (Protected)
router.post('/', auth, sweetController.addSweet);
router.post('/:id/purchase', auth, sweetController.purchaseSweet);

module.exports = router;