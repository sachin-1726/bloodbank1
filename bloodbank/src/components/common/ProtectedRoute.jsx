import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Spinner from "./Spinner";

export default function ProtectedRoute({ children }) {
  const { admin, loading } = useAuth();
  if (loading) return <Spinner text="Authenticating..." />;
  if (!admin)  return <Navigate to="/admin" replace />;
  return children;
}