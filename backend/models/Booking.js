import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  slot: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Slot',
    required: true,
  },
  ticketType: {
    type: String,
    enum: ['Free Darshan', 'Special Darshan', 'VIP Darshan'],
    default: 'Free Darshan',
  },
  price: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled'],
    default: 'confirmed',
  },
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
