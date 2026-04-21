import Slot from '../models/Slot.js';

export const getSlots = async (req, res) => {
  try {
    const slots = await Slot.find({});
    res.json(slots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createSlot = async (req, res) => {
  try {
    const { date, time, maxVisitors } = req.body;
    const slot = new Slot({ date, time, maxVisitors });
    const createdSlot = await slot.save();
    res.status(201).json(createdSlot);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSlot = async (req, res) => {
  try {
    const { date, time, maxVisitors } = req.body;
    const slot = await Slot.findById(req.params.id);

    if (slot) {
      slot.date = date || slot.date;
      slot.time = time || slot.time;
      slot.maxVisitors = maxVisitors || slot.maxVisitors;

      const updatedSlot = await slot.save();
      res.json(updatedSlot);
    } else {
      res.status(404).json({ message: 'Slot not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteSlot = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id);

    if (slot) {
      await Slot.deleteOne({ _id: slot._id });
      res.json({ message: 'Slot removed' });
    } else {
      res.status(404).json({ message: 'Slot not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
