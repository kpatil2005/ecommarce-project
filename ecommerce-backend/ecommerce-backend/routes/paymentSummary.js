import express from 'express';
import { CartItem } from '../models/CartItem.js';
import { Product } from '../models/Product.js';
import { DeliveryOption } from '../models/DeliveryOption.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.use(requireAuth);

// GET /api/payment-summary
router.get('/', async (req, res) => {
  try {
    const cartItems = await CartItem.find({ userId: req.userId });

    let totalItems = 0;
    let productCostCents = 0;
    let shippingCostCents = 0;

    for (const item of cartItems) {
      const product = await Product.findById(item.productId);
      const deliveryOption = await DeliveryOption.findById(item.deliveryOptionId);
      if (!product || !deliveryOption) continue;

      totalItems += item.quantity;
      productCostCents += product.priceCents * item.quantity;
      shippingCostCents += deliveryOption.priceCents;
    }

    const totalCostBeforeTaxCents = productCostCents + shippingCostCents;
    const taxCents = Math.round(totalCostBeforeTaxCents * 0.18); // GST 18%
    const totalCostCents = totalCostBeforeTaxCents + taxCents;

    res.json({
      totalItems,
      productCostCents,
      shippingCostCents,
      totalCostBeforeTaxCents,
      taxCents,
      totalCostCents
    });
  } catch (err) {
    console.error('Payment summary error:', err);
    res.status(500).json({ error: 'Failed to load payment summary.' });
  }
});

export default router;
