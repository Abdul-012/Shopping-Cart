const express = require('express');
const router = express.Router();
const { create, list } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, create);
router.get('/', protect, list);

module.exports = router;