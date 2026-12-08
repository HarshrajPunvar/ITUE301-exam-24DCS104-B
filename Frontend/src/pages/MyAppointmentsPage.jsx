
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppointmentCard from "../components/AppointmentCard";
import { useAuth } from "../context/AuthContext";

function MyAppointmentsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [status, setStatus] = useState("All");
  const [type, setType] = useState("All");

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/appointments/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (response.status === 401) {
          logout();
          navigate("/", { replace: true });
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Unable to load your appointments. Please try again.");
        }

        setAppointments(data.appointments || []);
      } catch (err) {
        setError(
          "Unable to load your appointments. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [API_URL, token]);

  const handleCancel = async (appointmentNo) => {
    try {
      const appointment = appointments.find(
        (item) => item.appointmentNo === appointmentNo
      );

      if (!appointment) return;

      const response = await fetch(
        `${API_URL}/appointments/${appointment._id}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Cancellation failed");
      }

      const updatedAppointment = data.appointment || data;

      setAppointments((previous) =>
        previous.map((item) =>
          item._id === appointment._id
            ? { ...item, ...updatedAppointment }
            : item
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredAppointments = appointments.filter(
    (appointment) =>
      (status === "All" || appointment.status === status) &&
      (type === "All" || appointment.visitType === type)
  );

  if (loading) {
    return <h2>Loading appointments...</h2>;
  }

  return (
    <div className="appointments-container">
      <h2>My Appointments</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="filters">
        <label>Filter by Status:</label>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All</option>
          <option value="booked">Booked</option>
          <option value="checked-in">Checked-in</option>
          <option value="in-consultation">In-consultation</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <label>Filter by Visit Type:</label>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="All">All</option>
          <option value="in-person">In-person</option>
          <option value="video">Video</option>
        </select>
      </div>

      {filteredAppointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        filteredAppointments.map((appointment) => (
          <AppointmentCard
            key={appointment._id}
            appointmentNo={appointment.appointmentNo}
            doctorName={
              appointment.doctorId?.name || "Unknown Doctor"
            }
            date={appointment.date}
            timeSlot={appointment.timeSlot}
            visitType={appointment.visitType}
            status={appointment.status}
            fee={appointment.fee}
            onCancel={handleCancel}
          />
        ))
      )}
    </div>
  );
}

export default MyAppointmentsPage;
