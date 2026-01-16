import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// requiredRole: 'Admin' | 'User' | undefined
export default function ProtectedRoute({ children, requiredRole }) {
  const { user } = useContext(AuthContext);

  if (!user) {
    // not authenticated
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    // redirect to their own panel
    return <Navigate to={user.role === 'Admin' ? '/admin-panel' : '/user-panel'} replace />;
  }

  return children;
}
