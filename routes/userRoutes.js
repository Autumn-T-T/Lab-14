const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// REGISTER
router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    try {
        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create user
        const user = new User({ username, email, password });
        await user.save();

        // Remove password from response
        const { password: pw, ...userData } = user.toObject();

        res.status(201).json(userData);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: 'Incorrect email or password' });
        }

        const validPassword = await user.isCorrectPassword(password);

        if (!validPassword) {
            return res.status(400).json({ message: 'Incorrect email or password' });
        }

        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        const { password: pw, ...userData } = user.toObject();

        res.json({ token, user: userData });

    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;