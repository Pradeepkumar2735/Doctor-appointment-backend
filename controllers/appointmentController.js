
const Appointment = require("../models/Appointment");
const User = require("../models/user");

// Book Appointment
const bookAppointment = async (req, res) => {
    try {
        const { doctorId, appointmentDate, appointmentTime, reason } = req.body;

        // Only patients can book
        if (req.user.role !== "patient") {
            return res.status(403).json({
                message: "Only patients can book appointments"
            });
        }

        if (!doctorId || !appointmentDate || !appointmentTime) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        // Check Doctor
        const doctor = await User.findOne({
            _id: doctorId,
            role: "doctor"
        });

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found"
            });
        }

        // Check appointment date
        const date = new Date(appointmentDate);

        if (Number.isNaN(date.getTime()) || date <= new Date()) {
            return res.status(400).json({
                message: "Please select a valid future appointment date"
            });
        }

        const appointment = await Appointment.create({
            patient: req.user.id,
            doctor: doctorId,
            appointmentDate: date,
            appointmentTime,
            reason
        });

        res.status(201).json({
            message: "Appointment booked successfully",
            appointment
        });

    } catch (error) {
        console.error("Appointment Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


const getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({
            patient: req.user.id
        })
        .populate("doctor", "name email specialization fees")
        .sort({ createdAt: -1 });

        res.status(200).json({
            message: "My appointments fetched successfully",
            totalAppointments: appointments.length,
            appointments
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const getDoctorAppointments = async (req, res) => {
    try {
        if (req.user.role !== "doctor") {
            return res.status(403).json({
                message: "Only doctors can view these appointments"
            });
        }

        const appointments = await Appointment.find({
            doctor: req.user.id
        })
        .populate("patient", "name email")
        .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Doctor appointments fetched successfully",
            totalAppointments: appointments.length,
            appointments
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const updateAppointmentStatus = async (req, res) => {
    try {
        if (req.user.role !== "doctor") {
            return res.status(403).json({
                message: "Only doctors can update appointments"
            });
        }

        const { status } = req.body;

        if (!["confirmed", "cancelled"].includes(status)) {
            return res.status(400).json({
                message: "Invalid appointment status"
            });
        }

        const appointment = await Appointment.findOneAndUpdate(
            {
                _id: req.params.id,
                doctor: req.user.id
            },
            { status },
            { returnDocument: "after", runValidators: true }
        );

        if (!appointment) {
            return res.status(404).json({
                message: "Appointment not found"
            });
        }

        res.status(200).json({
            message: "Appointment status updated successfully",
            appointment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



module.exports = { bookAppointment,getMyAppointments,getDoctorAppointments,updateAppointmentStatus };
