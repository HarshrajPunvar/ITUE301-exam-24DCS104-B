
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL;

function DoctorPanel() {
  const { token } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/appointments/doctor`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load appointments");
      }

      setAppointments(data.appointments || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [token]);

  const updateStatus = async (appointmentId, newStatus) => {
    try {
      const response = await fetch(
        `${API_URL}/appointments/${appointmentId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed");
      }

      alert("Appointment status updated successfully!");
      fetchAppointments();
    } catch (err) {
      alert(err.message);
    }
  };

  const getNextAction = (status) => {
    if (status === "booked") {
      return { label: "Check In", nextStatus: "checked-in" };
    }

    if (status === "checked-in") {
      return {
        label: "Start Consultation",
        nextStatus: "in-consultation",
      };
    }

    if (status === "in-consultation") {
      return {
        label: "Complete Appointment",
        nextStatus: "completed",
      };
    }

    return null;
  };

  if (loading) {
    return <div className="doctor-panel"><h2>Loading appointments...</h2></div>;
  }

  return (
    <div className="doctor-panel">
      <h1>Doctor Dashboard</h1>
      <p>Welcome to MediSlot Doctor Panel.</p>

      <div className="doctor-tools">
        <h2>Appointment Management</h2>

        <button onClick={fetchAppointments}>
          Refresh Appointments
        </button>

        {error && <p className="error-message">{error}</p>}

        <h3>Total Appointments: {appointments.length}</h3>

        {appointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          <div className="doctor-appointments">
            {appointments.map((appointment) => {
              const action = getNextAction(appointment.status);

              return (
                <div className="appointment-card" key={appointment._id}>
                  <h3>{appointment.appointmentNo}</h3>

                  <p>
                    <strong>Patient:</strong>{" "}
                    {appointment.patientId?.name}
                  </p>

                  <p>
                    <strong>Email:</strong>{" "}
                    {appointment.patientId?.email}
                  </p>

                  <p>
                    <strong>Doctor:</strong>{" "}
                    {appointment.doctorId?.name}
                  </p>

                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(appointment.date).toLocaleDateString("en-IN")}
                  </p>

                  <p>
                    <strong>Time:</strong> {appointment.timeSlot}
                  </p>

                  <p>
                    <strong>Visit Type:</strong> {appointment.visitType}
                  </p>

                  <p>
                    <strong>Fee:</strong> ₹{appointment.fee}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    <span className={`status-${appointment.status}`}>
                      {appointment.status}
                    </span>
                  </p>

                  {action && (
                    <button
                      onClick={() =>
                        updateStatus(appointment._id, action.nextStatus)
                      }
                    >
                      {action.label}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default DoctorPanel;
