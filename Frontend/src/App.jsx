
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

import LoginPage from "./pages/LoginPage";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import MyAppointmentsPage from "./pages/MyAppointmentsPage";

// Lazy loading DoctorPanel
const DoctorPanel = lazy(
  () => import("./pages/DoctorPanel")
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>

        <NavBar />

        <Routes>

          {/* Public Route */}
          <Route path="/" element={<LoginPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>

            <Route
              path="/book"
              element={<BookAppointmentPage />}
            />

            <Route
              path="/my-appointments"
              element={<MyAppointmentsPage />}
            />

          </Route>

          {/* Doctor Only Route */}
          <Route
            element={<ProtectedRoute allowedRole="doctor" />}
          >
            <Route
              path="/doctor"
              element={
                <Suspense fallback={<h2>Loading doctor tools...</h2>}>
                  <DoctorPanel />
                </Suspense>
              }
            />
          </Route>

          {/* Invalid Route */}
          <Route
            path="*"
            element={<h2>404 - Page Not Found</h2>}
          />

        </Routes>

      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
