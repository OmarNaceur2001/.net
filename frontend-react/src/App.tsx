import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { AdminLayout } from './components/AdminLayout';
import { AdminDashboard } from './pages/AdminDashboard';
import { StudentManagement } from './pages/StudentManagement';
import { TeacherManagement } from './pages/TeacherManagement';
import { ClassManagement } from './pages/ClassManagement';
import { AbsenceManagement } from './pages/AbsenceManagement';
import { UserDashboard } from './pages/UserDashboard';

const ProtectedRoute = ({ children, role }: { children: React.ReactNode, role?: string }) => {
  const { user, isLoading } = useAuth();
  
  if (isLoading) return <div className="h-screen w-screen flex items-center justify-center font-bold text-slate-400">Chargement...</div>;
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to={user.role === 'Admin' ? '/admin' : '/dashboard'} />;
  
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute role="Admin">
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="students" element={<StudentManagement />} />
            <Route path="teachers" element={<TeacherManagement />} />
            <Route path="classes" element={<ClassManagement />} />
            <Route path="absences" element={<AbsenceManagement />} />
          </Route>

          {/* Student Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute role="User">
              <UserDashboard />
            </ProtectedRoute>
          } />

          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="*" element={<div className="h-screen flex flex-col items-center justify-center font-bold text-slate-800">
            <h1 className="text-6xl">404</h1>
            <p>Page non trouvée</p>
          </div>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
