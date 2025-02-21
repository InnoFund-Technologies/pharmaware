import { Navigate, useLocation } from 'react-router-dom';
import React from 'react';
import {useAppSelector} from "@lib/redux-hooks";

const RequireAuth = ({ children }: { children: React.ReactNode }): React.ReactElement => {
  const location = useLocation();
  const {user} = useAppSelector((state) => state.auth);

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default RequireAuth;