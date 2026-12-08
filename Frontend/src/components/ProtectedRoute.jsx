
import { Navigate, Outlet } from "react-router-dom";   //Navigate - Redirects users to another page.
import { useAuth } from "../context/AuthContext";    //Outlet - Displays the protected child route.
                                                     //useAuth() - Gets login information from AuthContext.
function ProtectedRoute({ allowedRole }) {
  const { token, role } = useAuth();

  // Check whether user is logged in
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Check user role if a specific role is required
  if (allowedRole && role !== allowedRole) {
    return <Navigate to="/my-appointments" replace />;
  }

  // Allow access to the protected page
  return <Outlet />;
}

export default ProtectedRoute;
