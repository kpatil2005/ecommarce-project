import express from 'express';
import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import { DeliveryOption } from '../models/DeliveryOption.js';
import { CartItem } from '../models/CartItem.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// All order routes require authentication
router.use(requireAuth);

// GET /api/orders?expand=products
router.get('/', async (req, res) => {
  try {
    const expand = req.query.expand;
    const orders = await Order.find({ userId: req.userId }).sort({ orderTimeMs: -1 });

    if (expand === 'products') {
      const expanded = await Promise.all(orders.map(async (order) => {
        const products = await Promise.all(order.products.map(async (op) => {
          const product = await Product.findById(op.productId);
          return {
            ...op,
            product: product ? { ...product.toObject(), id: product._id } : null
          };
        }));
        return { ...order.toObject(), id: order._id, products };
      }));
      return res.json(expanded);
    }

    res.json(orders.map(o => ({ ...o.toObject(), id: o._id })));
  } catch (err) {
    console.error('Get orders error:', err);
    res.status(500).json({ error: 'Failed to load orders.' });
  }
});

// POST /api/orders  — place order from current cart
router.post('/', async (req, res) => {
  try {
    const cartItems = await CartItem.find({ userId: req.userId });

    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'Your cart is empty.' });
    }

    let totalCostCents = 0;
    const products = await Promise.all(cartItems.map(async (item) => {
      const product = await Product.findById(item.productId);
      if (!product) throw new Error(`Product not found: ${item.productId}`);

      const deliveryOption = await DeliveryOption.findById(item.deliveryOptionId);
      if (!deliveryOption) throw new Error(`Invalid delivery option: ${item.deliveryOptionId}`);

      totalCostCents += product.priceCents * item.quantity + deliveryOption.priceCents;

      return {
        productId: item.productId,
        quantity: item.quantity,
        estimatedDeliveryTimeMs: Date.now() + deliveryOption.deliveryDays * 24 * 60 * 60 * 1000
      };
    }));

    totalCostCents = Math.round(totalCostCents * 1.18); // GST 18%

    const order = await Order.create({
      userId: req.userId,
      orderTimeMs: Date.now(),
      totalCostCents,
      products
    });

    // Clear cart after order placed
    await CartItem.deleteMany({ userId: req.userId });

    res.status(201).json({ ...order.toObject(), id: order._id });
  } catch (err) {
    console.error('Place order error:', err);
    res.status(500).json({ error: 'Failed to place order. Please try again.' });
  }
});

// GET /api/orders/:orderId?expand=products
router.get('/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    const expand = req.query.expand;

    const order = await Order.findOne({ _id: orderId, userId: req.userId });
    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    if (expand === 'products') {
      const products = await Promise.all(order.products.map(async (op) => {
        const product = await Product.findById(op.productId);
        return {
          ...op,
          product: product ? { ...product.toObject(), id: product._id } : null
        };
      }));
      return res.json({ ...order.toObject(), id: order._id, products });
    }

    res.json({ ...order.toObject(), id: order._id });
  } catch (err) {
    console.error('Get order error:', err);
    res.status(500).json({ error: 'Failed to load order.' });
  }
});

export default router;
