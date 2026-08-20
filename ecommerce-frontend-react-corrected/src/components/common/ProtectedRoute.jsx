import { Navigate, Outlet } from "react-router-dom";
import { useApp } from "../../context/AppContext";
export default function ProtectedRoute({ roles }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return <Outlet />;
}
