const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  image: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: true,
    default: 0
  },
  sizes: [{
    type: String
  }],
  description: {
    type: String,
    default: ''
  },
  category: {
    type: String,
    default: ''
  },
});

module.exports = mongoose.models.Item || mongoose.model('Item', itemSchema);
