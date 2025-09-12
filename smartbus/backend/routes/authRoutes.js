import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

const router = express.Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 */
router.post('/register', async (req, res) => {
  const { rollNumber, password, dob, email } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ rollNumber });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const newUser = new User({
      rollNumber,
      password: hashedPassword,
      dob,
      email,
    });

    await newUser.save();

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error('Error in register:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 */
router.post('/login', async (req, res) => {
  const { rollNumber, password } = req.body;
  console.log("Login attempt for rollNumber:", rollNumber);
  console.log("Request body:", req.body);

  try {
    // Find user
    const user = await User.findOne({ rollNumber });
    if (!user) {
      console.log("User not found for rollNumber:", rollNumber);
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("Password mismatch for user:", rollNumber);
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Success
    res.json({
      message: 'Login successful',
      user: {
        rollNumber: user.rollNumber,
        email: user.email,
        dob: user.dob,
      }
    });
  } catch (err) {
    console.error('Error in login:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
