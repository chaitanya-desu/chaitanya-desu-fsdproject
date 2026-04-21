import express from 'express';
import { getSlots, createSlot, updateSlot, deleteSlot } from '../controllers/slotController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getSlots)
  .post(protect, admin, createSlot);

router.route('/:id')
  .put(protect, admin, updateSlot)
  .delete(protect, admin, deleteSlot);

export default router;
