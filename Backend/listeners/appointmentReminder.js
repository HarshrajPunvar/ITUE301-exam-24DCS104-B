
const {
  appointmentEvents
} = require("../controllers/appointmentController");

// Listen for new appointment booking
appointmentEvents.on("appointmentBooked", (data) => {
  console.log(
    "Appointment booked. Reminder scheduled for:",
    data.appointmentNo
  );

  // Simulate reminder after 2 seconds
  setTimeout(() => {
    console.log(
      `REMINDER: Appointment ${data.appointmentNo} for patient ${data.patientId}`
    );
  }, 2000);
});

console.log("Appointment Reminder Listener Started");

module.exports = appointmentEvents;
