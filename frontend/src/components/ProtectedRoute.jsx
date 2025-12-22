import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/useAuth";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
