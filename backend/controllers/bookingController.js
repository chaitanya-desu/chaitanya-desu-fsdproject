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

export const approveBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('slot');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.status === 'confirmed') return res.status(400).json({ message: 'Booking is already confirmed' });

    const slot = booking.slot;
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    if (slot.bookedCount >= slot.maxVisitors) return res.status(400).json({ message: 'Slot is fully booked' });

    booking.status = 'confirmed';
    await booking.save();

    slot.bookedCount += 1;
    await slot.save();

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const rejectBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    // If it was previously confirmed, free up the slot capacity
    if (booking.status === 'confirmed') {
      const slot = await Slot.findById(booking.slot);
      if (slot) {
        slot.bookedCount -= 1;
        await slot.save();
      }
    }

    booking.status = 'rejected';
    await booking.save();

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const rescheduleBooking = async (req, res) => {
  try {
    const { newSlotId } = req.body;
    const booking = await Booking.findById(req.params.id).populate('slot');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.user.toString() !== req.user._id.toString()) return res.status(401).json({ message: 'Not authorized' });

    const oldSlot = booking.slot;
    const newSlot = await Slot.findById(newSlotId);
    
    if (!newSlot) return res.status(404).json({ message: 'New slot not found' });
    if (newSlot.bookedCount >= newSlot.maxVisitors) return res.status(400).json({ message: 'New slot is fully booked' });

    // Verify new slot is within +/- 2 days of old slot
    const oldDate = new Date(oldSlot.date);
    const newDate = new Date(newSlot.date);
    const diffTime = Math.abs(newDate - oldDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays > 2) {
      return res.status(400).json({ message: 'Can only reschedule within 2 days of original booking' });
    }

    // Free up old slot capacity if booking was confirmed
    if (booking.status === 'confirmed') {
      oldSlot.bookedCount = Math.max(0, oldSlot.bookedCount - 1);
      await oldSlot.save();
    }

    booking.slot = newSlotId;
    booking.status = 'pending'; // Reset to pending after reschedule
    await booking.save();

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
