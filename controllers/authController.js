
const User = require("../models/user.js");
const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");
// Register User
const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const userRole = role || "patient";

        if (!["patient", "doctor"].includes(userRole)) {
           return res.status(400).json({
             message: "Invalid user role"
           });
        }

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: userRole
        });

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Registration Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


// Login User
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter email and password"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        // Generate JWT Token
       const token = jwt.sign(
           {
               id: user._id,
               role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // Login Response
        res.status(200).json({
            message: "Login successful",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        res.status(500).json({
            message: error.message
        });
    }

    
};


// Export both functions
module.exports = { registerUser, loginUser };
