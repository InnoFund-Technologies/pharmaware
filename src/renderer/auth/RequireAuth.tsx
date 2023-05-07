import { oneOfType, arrayOf, node } from 'prop-types';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';

const RequireAuth = ({ children }: { children: JSX.Element }) => {
  const location = useLocation();
  const { user } = useAuth();

  return user ? (
    children
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
};

RequireAuth.propTypes = {
  children: oneOfType([arrayOf(node), node]).isRequired,
};

export default RequireAuth;
