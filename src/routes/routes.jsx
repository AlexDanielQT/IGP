import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import ProtectedRoute from './ProtectedRoute';
import Home from '../pages/public/Home';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import TesistaDashboard from '../pages/tesista/Dashboard';

export const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  {
    element: <ProtectedRoute rolesPermitidos={['tesista']} />,
    children: [{
      element: <MainLayout />,
      children: [{ path: '/tesista/dashboard', element: <TesistaDashboard /> }],
    }],
  },
  {
    element: <ProtectedRoute rolesPermitidos={['asesor']} />,
    children: [{ element: <MainLayout />, children: [] }],
  },
  {
    element: <ProtectedRoute rolesPermitidos={['jurado']} />,
    children: [{ element: <MainLayout />, children: [] }],
  },
]);
