import express from 'express';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import nodemailer from 'nodemailer';

const router = express.Router();

// Test route (GET)
router.get('/login', (req, res) => {
  res.send('Login route is working. Use POST to login.');
});

// Login route (POST)
router.post('/login', async (req, res) => {
  const { rollNumber, password } = req.body;
  try {
    console.log('Login attempt for rollNumber:', rollNumber);
    console.log('Request body:', req.body);

    if (!rollNumber || !password) {
      return res.status(400).json({ message: 'Please provide rollNumber and password.' });
    }

    const user = await User.findOne({ rollNumber });
    if (!user) {
      console.log('User not found for rollNumber:', rollNumber);
      return res.status(400).json({ message: 'Invalid roll number or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log('Password mismatch for user:', rollNumber);
      return res.status(400).json({ message: 'Invalid roll number or password' });
    }

    console.log('Login successful for:', user.rollNumber);

    res.status(200).json({
      message: 'Login successful',
      user: { rollNumber: user.rollNumber, name: user.name },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Registration route (POST)
router.post('/register', async (req, res) => {
  const { name, rollNumber, password, dob, email } = req.body;

  try {
    if (!name || !rollNumber || !password || !dob || !email) {
      return res.status(400).json({ message: 'Please fill all required fields.' });
    }

    const existingUser = await User.findOne({ rollNumber });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      rollNumber,
      password: hashedPassword,
      dob,
      email,
    });

    await newUser.save();
    console.log('New user registered:', rollNumber);

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Forgot Password route (POST)
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    const genericMessage = 'If a user with that email exists, a password reset email has been sent.';

    if (!user) {
      return res.status(200).json({ message: genericMessage });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      to: user.email,
      from: process.env.EMAIL_USER,
      subject: 'Password Reset Request',
      html: `
        <p>Hello,</p>
        <p>We received a request to change the password for your account.</p>
        <p>If you did not request this, please ignore this email.</p>
        <p>To reset your password, click here: <a href="http://localhost:5173/reset-password">Reset Password</a></p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('Password reset email sent to:', user.email);

    res.status(200).json({ message: genericMessage });
  } catch (error) {
    console.error('Password reset error:', error);
    res.status(500).json({ message: 'Error sending reset email. Please try again.' });
  }
});

// Reset Password route (POST)
router.post('/reset-password', async (req, res) => {
  const { email, newPassword } = req.body;

  if (!email || !newPassword) {
    return res.status(400).json({ message: 'Email and new password are required.' });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    console.log('Password reset successful for:', email);

    res.status(200).json({ message: 'Password has been reset successfully.' });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ message: 'Error resetting password. Please try again.' });
  }
});

export default router;
