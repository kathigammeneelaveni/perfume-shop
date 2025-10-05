require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Schemas & Models
const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String,
  images: [String] // optional multiple images
});
const Product = mongoose.model('Product', productSchema);

const reviewSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  content: String,
  date: { type: Date, default: Date.now }
});
const Review = mongoose.model('Review', reviewSchema);

// Routes

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching products' });
  }
});

// Get product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching product' });
  }
});

// Get reviews for product
app.get('/api/reviews', async (req, res) => {
  const { productId } = req.query;
  if (!productId) return res.status(400).json({ error: 'productId query param required' });

  try {
    const reviews = await Review.find({ productId }).sort({ date: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching reviews' });
  }
});

// Add review
app.post('/api/reviews', async (req, res) => {
  const { productId, content } = req.body;
  if (!productId || !content) return res.status(400).json({ error: 'productId and content required' });

  try {
    const review = new Review({ productId, content });
    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ error: 'Server error adding review' });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
