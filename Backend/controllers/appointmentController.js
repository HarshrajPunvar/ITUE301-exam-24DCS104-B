
const mongoose = require("mongoose");
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const { EventEmitter } = require("events");

const appointmentEvents = new EventEmitter();

// Book Appointment
const bookAppointment = async (req, res, next) => {
  try {
    const { doctorId, date, timeSlot, visitType } = req.body;

    if (!mongoose.isValidObjectId(doctorId)) {
      return res.status(400).json({ message: "Invalid doctor ID" });
    }

    const doctor = await Doctor.findById(doctorId);

    if (!doctor || !doctor.isAvailable) {
      return res.status(404).json({ message: "Doctor not available" });
    }

    const appointmentDate = new Date(date);
    const normalizedDate = new Date(Date.UTC(
      appointmentDate.getUTCFullYear(),
      appointmentDate.getUTCMonth(),
      appointmentDate.getUTCDate()
    ));

    const existingAppointment = await Appointment.findOne({
      doctorId,
      date: normalizedDate,
      timeSlot,
      status: { $ne: "cancelled" }
    });

    if (existingAppointment) {
      return res.status(409).json({
        message: "This time slot is already booked"
      });
    }

    const fee = Math.round(
      visitType === "video"
        ? doctor.consultationFee * 0.8
        : doctor.consultationFee
    );

    const appointmentNo = "MED" + Date.now().toString().slice(-8);

    const appointment = await Appointment.create({
      appointmentNo,
      patientId: req.user.id,
      doctorId,
      date: normalizedDate,
      timeSlot,
      visitType,
      fee,
      status: "booked"
    });

    setImmediate(() => {
      appointmentEvents.emit("appointmentBooked", {
        appointmentNo,
        patientId: req.user.id
      });
    });

    res.status(201).json({
      message: "Appointment booked successfully",
      appointmentNo,
      appointment
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "This time slot is already booked"
      });
    }
    next(error);
  }
};

// Get Patient Appointments
const getMyAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({
      patientId: req.user.id
    })
      .populate("doctorId", "name specialization consultationFee")
      .sort({ date: -1, timeSlot: 1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments
    });
  } catch (error) {
    next(error);
  }
};

// Get All Appointments for Doctor Dashboard
const getDoctorAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId", "name email")
      .populate("doctorId", "name specialization consultationFee")
      .sort({ date: 1, timeSlot: 1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments
    });
  } catch (error) {
    next(error);
  }
};

// Cancel Appointment
const cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      patientId: req.user.id
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    if (appointment.status !== "booked") {
      return res.status(400).json({
        message: "Only booked appointments can be cancelled"
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.status(200).json({
      message: "Appointment cancelled successfully",
      appointment
    });
  } catch (error) {
    next(error);
  }
};

// Doctor Updates Appointment Status
const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid appointment ID"
      });
    }

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    const allowedTransitions = {
      booked: ["checked-in"],
      "checked-in": ["in-consultation"],
      "in-consultation": ["completed"]
    };

    const nextStatuses = allowedTransitions[appointment.status] || [];

    if (!nextStatuses.includes(status)) {
      return res.status(400).json({
        message: `Invalid status transition from ${appointment.status} to ${status}`
      });
    }

    appointment.status = status;
    await appointment.save();

    res.status(200).json({
      message: "Appointment status updated successfully",
      appointment
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  bookAppointment,
  getMyAppointments,
  getDoctorAppointments,
  cancelAppointment,
  updateAppointmentStatus,
  appointmentEvents
};
