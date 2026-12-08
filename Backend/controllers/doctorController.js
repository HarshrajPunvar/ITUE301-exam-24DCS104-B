
const Doctor = require("../models/Doctor");
const NodeCache = require("node-cache");

// Cache for 60 seconds
const doctorCache = new NodeCache({ stdTTL: 60 });

// GET ALL DOCTORS
const getDoctors = async (req, res, next) => {
  try {
    const cachedDoctors = doctorCache.get("doctors");

    if (cachedDoctors) {
      res.set("X-Cache", "HIT");

      return res.status(200).json({
        success: true,
        count: cachedDoctors.length,
        doctors: cachedDoctors
      });
    }

    const doctors = await Doctor.find().sort({ name: 1 });

    doctorCache.set("doctors", doctors);

    res.set("X-Cache", "MISS");

    res.status(200).json({
      success: true,
      count: doctors.length,
      doctors
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE DOCTOR
const updateDoctor = async (req, res, next) => {
  try {
    const {
      name,
      specialization,
      consultationFee,
      isAvailable
    } = req.body;

    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found"
      });
    }

    if (name !== undefined) doctor.name = name;
    if (specialization !== undefined) doctor.specialization = specialization;
    if (consultationFee !== undefined) doctor.consultationFee = consultationFee;
    if (isAvailable !== undefined) doctor.isAvailable = isAvailable;

    await doctor.save();

    // Invalidate cache after update
    doctorCache.del("doctors");

    res.status(200).json({
      message: "Doctor updated successfully",
      doctor
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDoctors,
  updateDoctor
};
