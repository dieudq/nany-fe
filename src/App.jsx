import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import './index.css'

// Pages
import Login from './pages/Login'
import WorkerDashboard from './pages/worker/WorkerDashboard'
import WorkerBookings from './pages/worker/WorkerBookings'
import WorkerProfile from './pages/worker/WorkerProfile'
import WorkerMessaging from './pages/worker/WorkerMessaging'
import WorkerEarnings from './pages/worker/WorkerEarnings'
import FamilyDashboard from './pages/family/FamilyDashboard'
import FamilyBookings from './pages/family/FamilyBookings'
import FamilyProfile from './pages/family/FamilyProfile'
import FamilyMessaging from './pages/family/FamilyMessaging'

// Protected Route Component
function ProtectedRoute({ children, requiredRole }) {
  const { auth } = useAuth()

  if (!auth) {
    return <Navigate to="/" replace />
  }

  if (requiredRole && auth.role !== requiredRole) {
    return <Navigate to="/" replace />
  }

  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* Worker Routes */}
      <Route
        path="/worker/dashboard"
        element={
          <ProtectedRoute requiredRole="worker">
            <WorkerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/worker/bookings"
        element={
          <ProtectedRoute requiredRole="worker">
            <WorkerBookings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/worker/profile"
        element={
          <ProtectedRoute requiredRole="worker">
            <WorkerProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/worker/messaging"
        element={
          <ProtectedRoute requiredRole="worker">
            <WorkerMessaging />
          </ProtectedRoute>
        }
      />
      <Route
        path="/worker/earnings"
        element={
          <ProtectedRoute requiredRole="worker">
            <WorkerEarnings />
          </ProtectedRoute>
        }
      />

      {/* Family Routes */}
      <Route
        path="/family/dashboard"
        element={
          <ProtectedRoute requiredRole="family">
            <FamilyDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/family/bookings"
        element={
          <ProtectedRoute requiredRole="family">
            <FamilyBookings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/family/profile"
        element={
          <ProtectedRoute requiredRole="family">
            <FamilyProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/family/messaging"
        element={
          <ProtectedRoute requiredRole="family">
            <FamilyMessaging />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
