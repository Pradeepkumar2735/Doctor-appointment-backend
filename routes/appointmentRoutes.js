
const express = require("express");
const router = express.Router();

const { bookAppointment,getMyAppointments,getDoctorAppointments,updateAppointmentStatus } = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");

// Book Appointment
router.post("/book", authMiddleware, bookAppointment);

//My Appointmet Route
router.get("/my-appointments", authMiddleware, getMyAppointments);

// Docter Appointmetnt Route
router.get("/doctor-appointments", authMiddleware, getDoctorAppointments);

//Update Appoinmet Router
router.put("/:id/status", authMiddleware, updateAppointmentStatus);


module.exports = router;
