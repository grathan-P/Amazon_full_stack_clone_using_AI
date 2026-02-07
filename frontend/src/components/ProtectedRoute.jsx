import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { toast } from 'react-toastify';

function ProtectedRoute() {
  const { session } = useSelector((state) => state.auth);

  if (!session) {
    toast.warn('You need to be logged in to access this page.');
    return <Navigate to="/auth" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
