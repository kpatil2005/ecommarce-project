import express from 'express';
import { DeliveryOption } from '../models/DeliveryOption.js';

const router = express.Router();

// GET /api/delivery-options?expand=estimatedDeliveryTime
router.get('/', async (req, res) => {
  try {
    const expand = req.query.expand;
    const deliveryOptions = await DeliveryOption.find().sort({ createdAt: 1 });

    if (expand === 'estimatedDeliveryTime') {
      const response = deliveryOptions.map(option => ({
        ...option.toObject(),
        id: option._id,
        estimatedDeliveryTimeMs: Date.now() + option.deliveryDays * 24 * 60 * 60 * 1000
      }));
      return res.json(response);
    }

    res.json(deliveryOptions.map(d => ({ ...d.toObject(), id: d._id })));
  } catch (err) {
    console.error('Get delivery options error:', err);
    res.status(500).json({ error: 'Failed to load delivery options.' });
  }
});

export default router;
