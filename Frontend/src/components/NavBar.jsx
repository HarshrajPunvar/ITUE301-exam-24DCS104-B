
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const { user, role, token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/">MediSlot</Link>
      </div>

      <div className="nav-links">
        {token && (
          <>
            {role === "patient" && (
              <>
                <Link to="/book">Book Appointment</Link>
                <Link to="/my-appointments">My Appointments</Link>
              </>
            )}

            {role === "doctor" && (
              <Link to="/doctor">Doctor Panel</Link>
            )}

            <span className="nav-user">
              Hello, {user?.name}
            </span>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

        {!token && <Link to="/">Login</Link>}
      </div>
    </nav>
  );
}

export default NavBar;
