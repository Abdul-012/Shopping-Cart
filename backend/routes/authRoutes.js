const express = require('express');
const router = express.Router();
const { register, login, list } = require('../controllers/authController');

router.post('/', register);
router.post('/login', login);
router.get('/', list);

module.exports = router;