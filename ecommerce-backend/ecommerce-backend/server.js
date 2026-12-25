import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

import { connectDB } from './models/db.js';
import { Product } from './models/Product.js';
import { DeliveryOption } from './models/DeliveryOption.js';
import passport from './config/passport.js';
import { CartItem } from './models/CartItem.js';

import { defaultProducts } from './defaultData/defaultProducts.js';
import { defaultDeliveryOptions } from './defaultData/defaultDeliveryOptions.js';

import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import deliveryOptionRoutes from './routes/deliveryOptions.js';
import cartItemRoutes from './routes/cartItems.js';
import orderRoutes from './routes/orders.js';
import resetRoutes from './routes/reset.js';
import paymentSummaryRoutes from './routes/paymentSummary.js';

const app = express();
const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import chatRoutes from "./routes/chat.js";

// Middleware
app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// Serve product images from the images folder
app.use('/images', express.static(path.join(__dirname, 'images')));

// API Routes
app.use("/api/chat", chatRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/delivery-options', deliveryOptionRoutes);
app.use('/api/cart-items', cartItemRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reset', resetRoutes);
app.use('/api/payment-summary', paymentSummaryRoutes);

// Serve built frontend
app.use(express.static(path.join(__dirname, 'dist')));
app.get('*', (req, res) => {
  const indexPath = path.join(__dirname, 'dist', 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).send('index.html not found. Run npm run build in the frontend.');
  }
});

// Global error handler
/* eslint-disable no-unused-vars */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});
/* eslint-enable no-unused-vars */

// Connect to MongoDB then seed default data if collections are empty
async function startServer() {
  await connectDB();

  const productCount = await Product.countDocuments();
  if (productCount === 0) {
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

    console.log('Default products and delivery options seeded.');
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
