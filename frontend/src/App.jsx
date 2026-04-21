import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';

import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { AlumniSearch } from './pages/AlumniSearch';
import { Chat } from './pages/Chat';
import { Events } from './pages/Events';
import { ContributionStatus } from './pages/ContributionStatus';
import { AdminContributionVerify } from './pages/AdminContributionVerify';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/alumni-search"
          element={
            <ProtectedRoute roles={['student', 'alumni']}>
              <AlumniSearch />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          }
        />

        <Route
          path="/events"
          element={
            <ProtectedRoute>
              <Events />
            </ProtectedRoute>
          }
        />

        <Route
          path="/contribution-status"
          element={
            <ProtectedRoute roles={['alumni']}>
              <ContributionStatus />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/contribution"
          element={
            <ProtectedRoute roles={['admin']}>
              <AdminContributionVerify />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Layout>
  );
}
