const express = require('express');
const router = express.Router();
const { addToCart, removeFromCart, list } = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');


router.post('/', protect, addToCart);
router.delete('/', protect, removeFromCart);
router.get('/', protect, require('../controllers/cartController').getCart);
router.put('/quantity', protect, require('../controllers/cartController').updateCartQuantity);

module.exports = router;