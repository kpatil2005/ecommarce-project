import express from 'express';
import { CartItem } from '../models/CartItem.js';
import { Product } from '../models/Product.js';
import { DeliveryOption } from '../models/DeliveryOption.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// All cart routes require authentication
router.use(requireAuth);

// GET /api/cart-items?expand=product
router.get('/', async (req, res) => {
  try {
    const expand = req.query.expand;
    const cartItems = await CartItem.find({ userId: req.userId }).sort({ createdAt: 1 });

    if (expand === 'product') {
      const expanded = await Promise.all(cartItems.map(async (item) => {
        const product = await Product.findById(item.productId);
        return {
          ...item.toObject(),
          id: item._id,
          product: product ? { ...product.toObject(), id: product._id } : null
        };
      }));
      return res.json(expanded);
    }

    res.json(cartItems.map(i => ({ ...i.toObject(), id: i._id })));
  } catch (err) {
    console.error('Get cart error:', err);
    res.status(500).json({ error: 'Failed to load cart.' });
  }
});

// POST /api/cart-items
router.post('/', async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId) {
      return res.status(400).json({ error: 'Product ID is required.' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(400).json({ error: 'Product not found.' });
    }

    if (typeof quantity !== 'number' || quantity < 1 || quantity > 10) {
      return res.status(400).json({ error: 'Quantity must be a number between 1 and 10.' });
    }

    let cartItem = await CartItem.findOne({ userId: req.userId, productId });
    if (cartItem) {
      cartItem.quantity = Math.min(cartItem.quantity + quantity, 10);
      await cartItem.save();
    } else {
      cartItem = await CartItem.create({
        userId: req.userId,
        productId,
        quantity,
        deliveryOptionId: '1'
      });
    }

    res.status(201).json({ ...cartItem.toObject(), id: cartItem._id });
  } catch (err) {
    console.error('Add to cart error:', err);
    res.status(500).json({ error: 'Failed to add item to cart.' });
  }
});

// PUT /api/cart-items/:productId
router.put('/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity, deliveryOptionId } = req.body;

    const cartItem = await CartItem.findOne({ userId: req.userId, productId });
    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found.' });
    }

    if (quantity !== undefined) {
      if (typeof quantity !== 'number' || quantity < 1) {
        return res.status(400).json({ error: 'Quantity must be a number greater than 0.' });
      }
      cartItem.quantity = quantity;
    }

    if (deliveryOptionId !== undefined) {
      const deliveryOption = await DeliveryOption.findById(deliveryOptionId);
      if (!deliveryOption) {
        return res.status(400).json({ error: 'Invalid delivery option.' });
      }
      cartItem.deliveryOptionId = deliveryOptionId;
    }

    await cartItem.save();
    res.json({ ...cartItem.toObject(), id: cartItem._id });
  } catch (err) {
    console.error('Update cart error:', err);
    res.status(500).json({ error: 'Failed to update cart item.' });
  }
});

// DELETE /api/cart-items/:productId
router.delete('/:productId', async (req, res) => {
  try {
    const { productId } = req.params;

    const cartItem = await CartItem.findOneAndDelete({ userId: req.userId, productId });
    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found.' });
    }

    res.status(204).send();
  } catch (err) {
    console.error('Delete cart error:', err);
    res.status(500).json({ error: 'Failed to delete cart item.' });
  }
});

export default router;
