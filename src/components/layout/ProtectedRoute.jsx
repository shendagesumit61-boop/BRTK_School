import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../constants/roles';

export const ProtectedRoute = ({ allowedRole }) => {
  const { currentUser, role, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs font-semibold text-slate-600">सत्र पडताळणी सुरू आहे (Verifying Session)...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && role !== allowedRole) {
    // Principal can access everything or redirect to their respective dashboard
    if (role === ROLES.PRINCIPAL) {
      return <Navigate to="/principal" replace />;
    } else {
      return <Navigate to="/teacher" replace />;
    }
  }

  return <Outlet />;
};

