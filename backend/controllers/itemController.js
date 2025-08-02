exports.deleteItem = async (req, res) => {
  const { id } = req.params;
  const deleted = await Item.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ message: 'Item not found' });
  res.json({ message: 'Item deleted' });
};
const Order = require('../models/Order');
const Item = require('../models/Item');

exports.getOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('items.item');
  res.json(orders);
};

exports.create = async (req, res) => {
  const { name, image, price, sizes, description, category, status } = req.body;
  const item = await Item.create({
    name,
    image,
    price,
    sizes,
    description,
    category,
    status
  });
  res.json(item);
};

exports.list = async (req, res) => {
  const items = await Item.find();
  res.json(items);
};