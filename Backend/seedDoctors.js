
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const Doctor = require("./models/Doctor");

dotenv.config();

const seedDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Doctor.deleteMany({});

    const doctors = [
      {
        name: "Dr. Rahul Sharma",
        specialization: "Cardiologist",
        consultationFee: 800,
        isAvailable: true
      },
      {
        name: "Dr. Priya Patel",
        specialization: "Dermatologist",
        consultationFee: 600,
        isAvailable: true
      },
      {
        name: "Dr. Amit Shah",
        specialization: "General Physician",
        consultationFee: 500,
        isAvailable: true
      }
    ];

    await Doctor.insertMany(doctors);

    console.log("3 Doctors Added Successfully");

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seeding Error:", error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedDoctors();
