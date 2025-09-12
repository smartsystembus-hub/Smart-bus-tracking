import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js'; // adjust path if needed

dotenv.config();

const insertUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB ✅');

    const rollNumber = '2023PECIT483';
    const plainPassword = '23-06-2006';
    const dob = '23-06-2006';
    const email = 'adikesavan873@gmail.com';
    const name = 'Adhi Kesavan'; // ✅ Added name field

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(plainPassword, salt);

    // Create user
    const newUser = new User({
      rollNumber,
      name,       // ✅ required field
      password: hashedPassword,
      dob,
      email,
    });

    await newUser.save();
    console.log('User inserted successfully 🎉');
    process.exit();
  } catch (err) {
    console.error('Error inserting user:', err);
    process.exit(1);
  }
};

insertUser();
