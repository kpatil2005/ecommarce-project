import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema({
  stars: { type: Number, required: true },
  count: { type: Number, required: true }
}, { _id: false });

const productSchema = new mongoose.Schema({
  _id: { type: String },   // keep the original UUID as _id
  image: { type: String, required: true },
  name: { type: String, required: true },
  rating: { type: ratingSchema, required: true },
  priceCents: { type: Number, required: true },
  keywords: { type: [String], required: true }
}, { timestamps: true });

export const Product = mongoose.model('Product', productSchema);
