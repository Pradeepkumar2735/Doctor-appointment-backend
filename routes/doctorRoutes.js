
const express = require("express");
const router = express.Router();

const {
    getAllDoctors,
    updateDoctorProfile,
    getDoctorById
} = require("../controllers/doctorController");

// Auth Middleware import
const authMiddleware = require("../middleware/authMiddleware");

// Get All Doctors
router.get("/", getAllDoctors);

// Update Doctor Profile
router.put("/profile", authMiddleware, updateDoctorProfile);

// Get Doctor Details By ID
router.get("/:id", getDoctorById);

module.exports = router;
