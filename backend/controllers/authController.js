const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const { json, request } = require("express");

// Generate JWT token
const genrateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" });
};

// Register user
exports.registerUser = async (req, res) => {
    const { fullName, email, password, profileImageUrl } = req.body;

    // Validation: check for missing fields
    if (!fullName || !email || !password) {
        return res.status(400).json({ message: "Please fill in all required fields" });
    }

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email is already in use" });
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create the user
        const user = await User.create({
            fullName,
            email,
            password: hashedPassword, 
            profileImageUrl,
        });

        // Respond with token and user data
        res.status(201).json({
            id: user._id,
            fullName: user.fullName,
            email: user.email,
            profileImageUrl: user.profileImageUrl,
            token: genrateToken(user._id),
        });
    } catch (err) {
        res.status(500).json({
            message: "Error registering user",
            error: err.message,
        });
    }
};


// Login user
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "All fields are require" });
    }
    try {
        const user = await User.findOne({ email });
       console.log(await user.comparePassword(password))
        if (!user || user.password!= password) {
            return res.status(400).json({ message: "invalid credential" });

            
        }

        res.status(200).json({
            id: user._id,
            user,
            token: genrateToken(user._id),
        });
    } catch (err) {
        res
            .status(500)
            .json({ message: "error registring user", error: err.message });
    }
    
}


// get user info user
exports.getUserInfo = async (req, res) => {
    try {
        const user = await user.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (err) {
        res
            .status
            .json({ message: "Error registring user", error: err.message })
    }
}