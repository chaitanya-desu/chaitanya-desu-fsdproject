import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Slot from './models/Slot.js';

dotenv.config();

const timeslots = [
  '08:00 AM - 10:00 AM',
  '10:00 AM - 12:00 PM',
  '01:00 PM - 03:00 PM',
  '03:00 PM - 05:00 PM',
  '05:00 PM - 07:00 PM'
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Generate slots for the next 15 days
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Start of day

    for (let i = 0; i < 15; i++) {
        const currentDate = new Date(today);
        currentDate.setDate(today.getDate() + i);

        for (const time of timeslots) {
            // Check if slot already exists to prevent duplicates if run multiple times
            const existingSlot = await Slot.findOne({ date: currentDate, time });
            if (!existingSlot) {
                await Slot.create({
                    date: currentDate,
                    time: time,
                    maxVisitors: 50,
                    bookedCount: 0
                });
            }
        }
    }

    console.log('Successfully created slots for 15 days!');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding slots:', err);
    process.exit(1);
  }
}

seed();
