import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const mongoUri = process.env.MONGO_URI;

const insertUser = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected for data insertion.');

    // Your user object
    const userData = {
      name: "Adikesavan J",
      rollNumber: "2023PECIT483",
      password: "23-06-2006", // plaintext for now
      dob: "23-06-2006",
      email: "adikesavan873@gmail.com"
    };

    const existingUser = await User.findOne({ rollNumber: userData.rollNumber });

    if (existingUser) {
      console.log('User already exists.');
    } else {
      const newUser = new User(userData);
      await newUser.save();
      console.log('User inserted successfully.');
    }

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
  }
};

insertUser();
