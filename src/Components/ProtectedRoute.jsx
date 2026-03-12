import React from 'react';
import { Navigate } from 'react-router-dom';
import { useGlobal } from '../Context/GlobalContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { usuarioActual } = useGlobal();

  if (!usuarioActual) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && usuarioActual.rol !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
