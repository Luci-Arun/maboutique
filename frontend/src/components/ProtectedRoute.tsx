import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
  role?: 'admin' | 'seller' | 'authenticated';
}

export default function ProtectedRoute({ children, role = 'authenticated' }: ProtectedRouteProps) {
  const { isAuthenticated, isAdmin, isSeller } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role === 'admin' && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  if (role === 'seller' && !isSeller) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
