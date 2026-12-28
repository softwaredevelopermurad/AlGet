import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProtectedRoute({ admin }) {
  const user = useSelector((s) => s.auth.user);
  const { pathname } = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: pathname }} replace />;
  return admin && user.role !== 'admin' ? <Navigate to="/" replace /> : <Outlet />;
}