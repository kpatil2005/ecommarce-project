import express from 'express';
import { Product } from '../models/Product.js';

const router = express.Router();

// GET /api/products?search=...
router.get('/', async (req, res) => {
  try {
    const search = req.query.search;

    let products;
    if (search) {
      const regex = new RegExp(search, 'i');
      products = await Product.find({
        $or: [
          { name: regex },
          { keywords: regex }
        ]
      }).sort({ createdAt: 1 });
    } else {
      products = await Product.find().sort({ createdAt: 1 });
    }

    // Map _id to id for frontend compatibility
    res.json(products.map(p => ({ ...p.toObject(), id: p._id })));
  } catch (err) {
    console.error('Get products error:', err);
    res.status(500).json({ error: 'Failed to load products.' });
  }
});

// GET /api/products/:id  — single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found.' });
    res.json({ ...product.toObject(), id: product._id });
  } catch (err) {
    console.error('Get product error:', err);
    res.status(500).json({ error: 'Failed to load product.' });
  }
});

export default router;
