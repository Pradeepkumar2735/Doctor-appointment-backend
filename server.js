
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDataBase = require("./config/database.js");


const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/doctors", require("./routes/doctorRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));

// Connect Database
connectDataBase();

app.get("/", (req, res) => {
    res.send("Doctor Appointment is Running!");
});

app.get("/api/test", (req, res) => {
    res.status(200).json({
        message: "API is working successfully!"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
