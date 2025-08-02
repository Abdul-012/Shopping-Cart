const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },
      qty: Number,
    },
  ],
  createdAt: { type: Date, default: Date.now },
});
module.exports = mongoose.models.Order || mongoose.model('Order', orderSchema);