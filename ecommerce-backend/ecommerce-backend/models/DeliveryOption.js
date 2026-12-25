import mongoose from 'mongoose';

const deliveryOptionSchema = new mongoose.Schema({
  _id: { type: String },   // keep "1", "2", "3" as _id
  deliveryDays: { type: Number, required: true },
  priceCents: { type: Number, required: true }
}, { timestamps: true });

export const DeliveryOption = mongoose.model('DeliveryOption', deliveryOptionSchema);
