import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  productId: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  deliveryOptionId: {
    type: String,
    required: true,
    default: '1'
  }
}, { timestamps: true });

export const CartItem = mongoose.model('CartItem', cartItemSchema);
