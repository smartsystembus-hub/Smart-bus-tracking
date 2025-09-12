import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const migratePasswords = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const users = await User.find();

    for (const user of users) {
      // Check if already hashed (bcrypt hashes start with $2a$ or $2b$)
      if (!user.password.startsWith('$2')) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
        await user.save();
        console.log(`Updated password for ${user.rollNumber}`);
      }
    }

    console.log('Password migration completed ✅');
    process.exit();
  } catch (err) {
    console.error('Migration error:', err);
    process.exit(1);
  }
};

migratePasswords();
