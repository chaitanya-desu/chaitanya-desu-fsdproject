import express from 'express';
import { createBooking, getMyBookings, getAllBookings, approveBooking, rejectBooking, rescheduleBooking } from '../controllers/bookingController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, createBooking)
  .get(protect, admin, getAllBookings);

router.route('/my-bookings').get(protect, getMyBookings);

router.route('/:id/approve').put(protect, admin, approveBooking);
router.route('/:id/reject').put(protect, admin, rejectBooking);
router.route('/:id/reschedule').put(protect, rescheduleBooking);

export default router;
