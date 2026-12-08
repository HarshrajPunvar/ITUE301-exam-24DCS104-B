
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

dotenv.config();

const createDoctor = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash("123456", 10);

    await User.findOneAndUpdate(
      { email: "doctor@medislot.com" },
      {
        name: "Dr. MediSlot",
        email: "doctor@medislot.com",
        password: hashedPassword,
        role: "doctor"
      },
      { upsert: true, new: true, runValidators: true }
    );

    console.log("Doctor Account Created Successfully");
    console.log("Email: doctor@medislot.com");
    console.log("Password: 123456");

    await mongoose.connection.close();
  } catch (error) {
    console.error(error.message);
    await mongoose.connection.close();
  }
};

createDoctor();
