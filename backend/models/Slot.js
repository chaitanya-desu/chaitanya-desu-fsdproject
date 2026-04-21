import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true, // e.g. '10:00 AM - 11:00 AM'
  },
  maxVisitors: {
    type: Number,
    required: true,
  },
  bookedCount: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

export default mongoose.model('Slot', slotSchema);
