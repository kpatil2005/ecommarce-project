import express from 'express';
import { Product } from '../models/Product.js';
import { DeliveryOption } from '../models/DeliveryOption.js';
import { CartItem } from '../models/CartItem.js';
import { Order } from '../models/Order.js';
import { defaultProducts } from '../defaultData/defaultProducts.js';
import { defaultDeliveryOptions } from '../defaultData/defaultDeliveryOptions.js';
import { defaultCart } from '../defaultData/defaultCart.js';
import { defaultOrders } from '../defaultData/defaultOrders.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.use(requireAuth);

// POST /api/reset  — resets products and delivery options, clears user cart and orders
router.post('/', async (req, res) => {
  try {
    // Reset shared collections
    await Product.deleteMany({});
    await DeliveryOption.deleteMany({});

    // Reset only this user's data
    await CartItem.deleteMany({ userId: req.userId });
    await Order.deleteMany({ userId: req.userId });

    const timestamp = Date.now();

    await Product.insertMany(defaultProducts.map((p, i) => ({
      ...p,
      _id: p.id,
      createdAt: new Date(timestamp + i),
      updatedAt: new Date(timestamp + i)
    })));

    await DeliveryOption.insertMany(defaultDeliveryOptions.map((d, i) => ({
      ...d,
      _id: d.id,
      createdAt: new Date(timestamp + i),
      updatedAt: new Date(timestamp + i)
    })));

    await CartItem.insertMany(defaultCart.map((c, i) => ({
      ...c,
      userId: req.userId,
      createdAt: new Date(timestamp + i),
      updatedAt: new Date(timestamp + i)
    })));

    await Order.insertMany(defaultOrders.map((o, i) => ({
      ...o,
      _id: o.id,
      userId: req.userId,
      createdAt: new Date(timestamp + i),
      updatedAt: new Date(timestamp + i)
    })));

    res.status(204).send();
  } catch (err) {
    console.error('Reset error:', err);
    res.status(500).json({ error: 'Failed to reset data.' });
  }
});

export default router;
