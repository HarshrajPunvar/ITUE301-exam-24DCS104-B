
const validateAppointment = (req, res, next) => {
  const { doctorId, date, timeSlot, visitType } = req.body;

  if (!doctorId || !date || !timeSlot || !visitType) {
    return res.status(400).json({
      message: "All appointment fields are required"
    });
  }

  const validSlots = [
    "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "12:00", "12:30"
  ];

  if (!validSlots.includes(timeSlot)) {
    return res.status(400).json({
      message: "Invalid time slot"
    });
  }

  if (!["in-person", "video"].includes(visitType)) {
    return res.status(400).json({
      message: "Invalid visit type"
    });
  }

  const appointmentDate = new Date(date);

  if (isNaN(appointmentDate.getTime())) {
    return res.status(400).json({
      message: "Invalid appointment date"
    });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  appointmentDate.setHours(0, 0, 0, 0);

  if (appointmentDate < today) {
    return res.status(400).json({
      message: "Appointment date cannot be in the past"
    });
  }

  next();
};

module.exports = validateAppointment;
