
const User = require("../models/user");

// Get All Doctors
const getAllDoctors = async (req, res) => {
    try {
        const doctors = await User.find(
            { role: "doctor" },
            "-password"
        );

        res.status(200).json({
            message: "Doctors fetched successfully",
            totalDoctors: doctors.length,
            doctors
        });

    } catch (error) {
        console.error("Get Doctors Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


const updateDoctorProfile = async (req, res) => {
    try {
        const { specialization, experience, fees, about, image } = req.body;

        if (req.user.role !== "doctor") {
            return res.status(403).json({
                message: "Only doctors can update their profile"
            });
        }

        const doctor = await User.findByIdAndUpdate(
            req.user.id,
            {
                specialization,
                experience,
                fees,
                about,
                image
            },
            { returnDocument: "after", runValidators: true }
        ).select("-password");

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found"
            });
        }

        res.status(200).json({
            message: "Doctor profile updated successfully",
            doctor
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const getDoctorById = async (req, res) => {
    try {
        const doctor = await User.findOne(
            {
                _id: req.params.id,
                role: "doctor"
            },
            "-password"
        );

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found"
            });
        }

        res.status(200).json({
            message: "Doctor details fetched successfully",
            doctor
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = { getAllDoctors, updateDoctorProfile, getDoctorById };