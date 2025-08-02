const express = require('express');
const router = express.Router();
const { create, list, deleteItem } = require('../controllers/itemController');

router.post('/', create);
router.get('/', list);
router.delete('/:id', deleteItem);

module.exports = router;