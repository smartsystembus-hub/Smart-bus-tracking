// bus-tracker-backend/models/User.js

import mongoose from 'mongoose'; // Import mongoose

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    rollNumber: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    dob: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    resetPasswordToken: String,
    resetPasswordExpires: Date,
    resetPasswordToken: String,
    resetPasswordExpire: Date

});

const User = mongoose.model('User', userSchema);

export default User; // Export the User model