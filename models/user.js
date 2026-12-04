
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["patient", "doctor"],
        default: "patient"
    },
    
   specialization: {
      type: String,
      default: ""
    },

   experience: {
      type: Number,
      default: 0
    },

   fees: {
      type: Number,
      default: 0
    },

    image: {
       type: String,
       default: ""
    },

    about: {
      type: String,
      default: ""
    }


}, { timestamps: true });

const User = mongoose.model("User", userSchema);

module.exports = User;
