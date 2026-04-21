import Booking from '../models/Booking.js';
import Slot from '../models/Slot.js';

export const createBooking = async (req, res) => {
  try {
    const { slotId, ticketType, price } = req.body;
    
    // Check if slot exists
    const slot = await Slot.findById(slotId);
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    // Check capacity
    if (slot.bookedCount >= slot.maxVisitors) {
      return res.status(400).json({ message: 'Slot is fully booked' });
    }

    // Check if user already booked this slot
    const existingBooking = await Booking.findOne({ user: req.user._id, slot: slotId });
    if (existingBooking && existingBooking.status === 'confirmed') {
      return res.status(400).json({ message: 'You have already booked this slot' });
    }

    const booking = new Booking({
      user: req.user._id,
      slot: slotId,
      ticketType: ticketType || 'Free Darshan',
      price: price || 0,
    });

    const createdBooking = await booking.save();
    
    // Increment bookedCount
    slot.bookedCount += 1;
    await slot.save();

    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('slot');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).populate('user', 'id name email').populate('slot');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
