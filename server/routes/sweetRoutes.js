const express = require('express');
const router = express.Router();
const sweetController = require('../controllers/sweetController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// Public Routes
router.get('/search', sweetController.searchSweets);
router.get('/', sweetController.getAllSweets);

// Admin Only Routes
router.post('/', auth, admin, sweetController.addSweet);
router.put('/:id', auth, admin, sweetController.updateSweet); // <--- NEW REQUIREMENT
router.delete('/:id', auth, admin, sweetController.deleteSweet);      
router.post('/:id/restock', auth, admin, sweetController.restockSweet);

// Customer Route
router.post('/:id/purchase', auth, sweetController.purchaseSweet);

module.exports = router;