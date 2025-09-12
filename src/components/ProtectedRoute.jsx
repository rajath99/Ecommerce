import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Check for the authentication token.
  // In a real app, you would also validate this token.
  const token = localStorage.getItem('token');

  // If a token exists, render the child route (using Outlet).
  // If not, redirect the user to the login page.
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;