
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

// Register API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Protected API
router.get("/profile", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "User profile accessed successfully",
        user: req.user
    });
});

module.exports = router;
