import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingState from '../components/common/LoadingState';

/** Root route "/" — sends the visitor to the right place based on session state. */
export default function LandingRedirect() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingState variant="spinner" label="Loading Project Portfolio Management…" />;
  }

  return <Navigate to={isAuthenticated ? '/dashboard' : '/signin'} replace />;
}
