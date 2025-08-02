const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();


const app = express();
app.use(cors());
app.use(express.json());

app.use('/users', require('./routes/authRoutes'));
app.use('/items', require('./routes/itemRoutes'));
app.use('/carts', require('./routes/cartRoutes'));
app.use('/orders', require('./routes/orderRoutes'));

app.get('/', (req, res) => {
  res.send('Shopping Cart API is running!');
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});








const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));