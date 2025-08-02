// Update quantity of a cart item
exports.updateCartQuantity = async (req, res) => {
  const user = req.user;
  const { itemId, size, qty } = req.body;
  let cart = await Cart.findOne({ user: user._id });
  if (!cart) return res.status(404).json({ message: 'Cart not found' });
  const item = cart.items.find(i => i.item.toString() === itemId && i.size === size);
  if (!item) return res.status(404).json({ message: 'Item not found in cart' });
  if (qty <= 0) {
    cart.items = cart.items.filter(i => !(i.item.toString() === itemId && i.size === size));
  } else {
    item.qty = qty;
  }
  await cart.save();
  await cart.populate('items.item');
  res.json(cart);
};
const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const bcrypt = require('bcryptjs');
const Cart = require('../models/cart');
const Item = require('../models/Item');

exports.getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.item');
  res.json(cart || { items: [] });
};

exports.register = async (req, res) => {
  const { username, password } = req.body;
  const userExists = await User.findOne({ username });
  if (userExists) return res.status(400).json({ message: 'User exists' });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ username, password: hashed });
  const token = generateToken(user._id);
  res.json({ token });
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

  const token = generateToken(user._id);
  res.json({ token });
};

exports.addToCart = async (req, res) => {
  const user = req.user;
  const { itemId, size } = req.body;
  let cart = await Cart.findOne({ user: user._id });
  if (!cart) cart = await Cart.create({ user: user._id, items: [] });
  const item = await Item.findById(itemId);
  if (!item) return res.status(404).json({ message: 'Item not found' });
  // Check if item with same size already in cart
  const existing = cart.items.find(i => i.item.toString() === itemId && i.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.items.push({ item: item._id, qty: 1, size });
  }
  await cart.save();
  await cart.populate('items.item');
  res.json(cart);
};

exports.removeFromCart = async (req, res) => {
  const user = req.user;
  // Support both req.body and req.query for DELETE
  const itemId = req.body.itemId || req.query.itemId;
  const size = req.body.size || req.query.size;
  let cart = await Cart.findOne({ user: user._id });
  if (!cart) return res.status(404).json({ message: 'Cart not found' });
  cart.items = cart.items.filter(i => !(i.item.toString() === itemId && i.size === size));
  await cart.save();
  await cart.populate('items.item');
  res.json(cart);
};

exports.list = async (req, res) => {
  const carts = await Cart.find().populate('user').populate('items.item');
  res.json(carts);
};