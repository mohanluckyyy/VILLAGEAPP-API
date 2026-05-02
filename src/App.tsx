/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'sonner';

// Shell components (to be implemented)
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import DashboardLayout from './components/layout/DashboardLayout';
import Overview from './pages/dashboard/Overview';
import ApiKeys from './pages/dashboard/ApiKeys';
import Explorer from './pages/dashboard/Explorer';
import Docs from './pages/dashboard/Docs';
import UserManagement from './pages/dashboard/UserManagement';

const ProtectedRoute = ({ children, requireApproved = false, requireAdmin = false }: { children: React.ReactNode, requireApproved?: boolean, requireAdmin?: boolean }) => {
  const { user, profile, loading, isAdmin, isApproved } = useAuth();

  if (loading) return <div className="h-screen w-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (requireAdmin && !isAdmin) return <Navigate to="/dashboard" />;
  if (requireApproved && !isApproved) return <div className="h-screen flex items-center justify-center p-4"><div className="text-center max-w-md"> <h1 className="text-2xl font-bold mb-2">Access Pending</h1><p className="text-slate-600">Your account is currently under review. B2B features will be available once approved.</p></div></div>;

  return <>{children}</>;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <DashboardLayout />
        </ProtectedRoute>
      }>
        <Route index element={<Overview />} />
        <Route path="keys" element={
          <ProtectedRoute requireApproved>
            <ApiKeys />
          </ProtectedRoute>
        } />
        <Route path="explorer" element={<Explorer />} />
        <Route path="docs" element={<Docs />} />
        <Route path="admin" element={
          <ProtectedRoute requireAdmin>
            <UserManagement />
          </ProtectedRoute>
        } />
      </Route>
      
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
        <Toaster position="top-right" />
      </Router>
    </AuthProvider>
  );
}
