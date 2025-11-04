
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute() {
  const { isAuthenticated, loading, user } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="p-8 text-center">⏳ Đang xác thực phiên đăng nhập...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (user.role === "admin" && location.pathname === "/") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  if (user.role === "staff" && location.pathname === "/") {
    return <Navigate to="/staff/dashboard" replace />;
  }

  if (user.role === "family" && location.pathname === "/") {
    return <Navigate to="/family/dashboard" replace />;
  }

 
  return <Outlet />;
}
