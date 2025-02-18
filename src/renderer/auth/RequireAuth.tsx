import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import React from 'react';

const RequireAuth = ({ children }: { children: React.ReactNode }): React.ReactElement => {
  const location = useLocation();
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default RequireAuth;