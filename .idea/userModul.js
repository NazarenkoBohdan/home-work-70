const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        maxlength: 50,
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        match: [/.+@.+\..+/, 'Please enter a valid email'],
    },
    age: {
        type: Number,
        min: 0,
        max: 120,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
}, { timestamps: true });

// Індексація для швидкого пошуку
userSchema.index({ email: 1 });

module.exports = mongoose.model('User', userSchema);
