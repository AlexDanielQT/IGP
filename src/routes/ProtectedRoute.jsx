import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ rolesPermitidos }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (rolesPermitidos && !rolesPermitidos.includes(user.rol)) return <Navigate to="/" replace />;
  return <Outlet />;
}
