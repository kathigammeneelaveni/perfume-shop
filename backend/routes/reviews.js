// routes/reviews.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.post('/:productId', async (req, res) => {
  const { username, comment } = req.body;
  try {
    const product = await Product.findById(req.params.productId);
    product.reviews.push({ username, comment });
    await product.save();
    res.status(200).json({ username, comment });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add review' });
  }
});

module.exports = router;
