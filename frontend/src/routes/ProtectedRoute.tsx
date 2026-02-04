import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

type ProtectedRouteProps = {
  children: JSX.Element;
};

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { auth } = useAuth();
  if (auth.status === 'loading') {
    return <div className="p-10 text-center text-sky-700">Loading...</div>;
  }
  if (!auth.accessToken) {
    return <Navigate to="/login" replace />;
  }
  return children;
};
