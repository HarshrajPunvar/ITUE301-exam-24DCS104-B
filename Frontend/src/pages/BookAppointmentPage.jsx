
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

function BookAppointmentPage() {
  const { token } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [visitType, setVisitType] = useState("in-person");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const timeSlots = [
    "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "12:00", "12:30"
  ];

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/doctors`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load doctors");
        }

        setDoctors(data.doctors || data);
      } catch (error) {
        setMessage(error.message);
      }
    };

    fetchDoctors();
  }, []);

  const selectedDoctor = doctors.find(
    (doctor) => doctor._id === doctorId
  );

  // Fee is derived during render, not stored in state
  const payableFee = selectedDoctor
    ? Math.round(
        visitType === "video"
          ? selectedDoctor.consultationFee * 0.8
          : selectedDoctor.consultationFee
      )
    : 0;

  const handleBooking = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/appointments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            doctorId,
            date,
            timeSlot,
            visitType
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setMessage(
        `Appointment booked successfully! Appointment No: ${data.appointmentNo || data.appointment?.appointmentNo}`
      );

      setDoctorId("");
      setDate("");
      setTimeSlot("");
      setVisitType("in-person");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-container">
      <h2>Book Appointment</h2>

      <form onSubmit={handleBooking}>
        <label>Select Doctor</label>
        <select
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
          required
        >
          <option value="">Choose Doctor</option>

          {doctors.filter((doctor) => doctor.isAvailable).map((doctor) => (
            <option key={doctor._id} value={doctor._id}>
              {doctor.name} - {doctor.specialization} (₹{doctor.consultationFee})
            </option>
          ))}
        </select>

        <label>Select Date</label>
        <input
          type="date"
          min={new Date().toISOString().split("T")[0]}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label>Select Time Slot</label>
        <select
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
          required
        >
          <option value="">Choose Time</option>
          {timeSlots.map((slot) => (
            <option key={slot} value={slot}>{slot}</option>
          ))}
        </select>

        <label>Visit Type</label>
        <select
          value={visitType}
          onChange={(e) => setVisitType(e.target.value)}
        >
          <option value="in-person">In-Person</option>
          <option value="video">Video</option>
        </select>

        <h3>Payable fee: ₹{payableFee}</h3>

        <button type="submit" disabled={loading}>
          {loading ? "Booking..." : "Book Appointment"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default BookAppointmentPage;
