import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children, requiredRole = null }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

  if (requiredRole && !Array.isArray(requiredRole)) {
    requiredRole = [requiredRole];
  }

  if (requiredRole && !requiredRole.includes(user?.role)) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Access Denied</h2>
        <p>You do not have permission to access this page.</p>
        <p>Required role: {requiredRole.join(", ")}</p>
        <p>Your role: {user?.role}</p>
      </div>
    );
  }

  return children;
}
