import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import LandingPage from "./pages/LandingPage/LandingPage";
import SignUp from "./pages/Auth/SignUp";
import Login from "./pages/Auth/Login";

import ProtectedRoute from "./routes/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import MarketorDashboard from "./pages/Marketor/MarketorDashboard";
import RegulatorDashboard from "./pages/Regulator/RegulatorDashboard";
import Command from "./pages/Regulator/Command";
import Marketor from "./pages/Regulator/Marketor";
import Consommation from "./pages/Regulator/Consommation";
import Administration from "./pages/Regulator/Administration";
import Autorisation from "./pages/Regulator/Autorisation";
import NewAutorisation from "./pages/Regulator/NewAutorisation";

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute requiredRole="regulator" />}>
            <Route
              path="/regulator-dashboard"
              element={<RegulatorDashboard />}
            />
            <Route path="/command" element={<Command />} />
            <Route path="/marketor" element={<Marketor />} />
            <Route path="/consommation" element={<Consommation />} />
            <Route path="/administration" element={<Administration />} />
            <Route path="/autorisation" element={<Autorisation />} />
            <Route path="/new-autorisation" element={<NewAutorisation />} />
          </Route>
          <Route element={<ProtectedRoute requiredRole="marketor" />}>
            <Route path="/marketor-dashboard" element={<MarketorDashboard />} />
          </Route>
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>

      <Toaster
        toastOptions={{
          className: "",
          style: {
            fontSize: "13px",
          },
        }}
      />
    </AuthProvider>
  );
};

export default App;
