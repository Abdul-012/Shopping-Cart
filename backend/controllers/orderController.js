const Order = require('../models/Order');
const Cart = require('../models/cart');

exports.create = async (req, res) => {
  const user = req.user;
  const cart = await Cart.findOne({ user: user._id });
  if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart is empty' });
  const order = await Order.create({ user: user._id, items: cart.items });
  cart.items = [];
  await cart.save();
  res.json({ message: 'Order successful', orderId: order._id });
};

exports.list = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('items.item');
  res.json(orders);
};