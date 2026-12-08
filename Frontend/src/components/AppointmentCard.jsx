
function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel
}) {
  const statusColors = {
    booked: "blue",
    "checked-in": "teal",
    "in-consultation": "orange",
    completed: "green",
    cancelled: "grey"
  };

  const formattedDate = new Date(date).toLocaleDateString("en-GB");

  return (
    <div className="appointment-card">
      <h3>Appointment #{appointmentNo}</h3>

      <p><strong>Doctor:</strong> {doctorName}</p>
      <p><strong>Date:</strong> {formattedDate}</p>
      <p><strong>Time:</strong> {timeSlot}</p>
      <p><strong>Visit Type:</strong> {visitType}</p>
      <p><strong>Fee:</strong> ₹{fee}</p>

      <span
        className="status-badge"
        style={{
          backgroundColor: statusColors[status] || "grey",
          color: "white",
          padding: "5px 12px",
          borderRadius: "20px"
        }}
      >
        {status}
      </span>

      {visitType === "video" && (
        <span className="video-tag"> VIDEO </span>
      )}

      {status === "booked" && (
        <button onClick={() => onCancel(appointmentNo)}>
          Cancel
        </button>
      )}
    </div>
  );
}

export default AppointmentCard;
