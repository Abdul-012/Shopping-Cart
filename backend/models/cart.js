const mongoose = require('mongoose');
const cartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true },
  items: [
    {
      item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },
      qty: { type: Number, default: 1 },
      size: { type: String, default: '' },
    },
  ],
});

module.exports = mongoose.models.Cart || mongoose.model('Cart', cartSchema);