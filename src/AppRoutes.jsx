import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

// Layouts
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Auth Pages
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import ForgotPassword from './components/auth/ForgotPassword';
import VerifyOTP from './components/auth/VerifyOTP';
import ResetPassword from './components/auth/ResetPassword';

// Dashboard Pages
import AdminDashboard from './components/dashboard/AdminDashboard';
import TrainerDashboard from './components/dashboard/TrainerDashboard';
import MemberDashboard from './components/dashboard/MemberDashboard';

// Member Pages
import Profile from './components/member/Profile';
import Membership from './components/member/Membership';
import WorkoutPlans from './components/member/WorkoutPlans';
import DietPlan from './components/member/DietPlan';
import DailyDietTracker from './components/member/DailyDietTracker';
import ProgressTracking from './components/member/ProgressTracking';
import Attendance from './components/member/Attendance';
import Payments from './components/member/Payments';
import TrainerBooking from './components/member/TrainerBooking';

// Trainer Pages
import TrainerMembers from './components/trainer/TrainerMembers';
import CreateWorkoutPlan from './components/trainer/CreateWorkoutPlan';
import CreateDietPlan from './components/trainer/CreateDietPlan';
import MemberProgress from './components/trainer/MemberProgress';
import AttendanceManagement from './components/trainer/AttendanceManagement';
import TrainerChat from './components/trainer/TrainerChat';

// Admin Pages
import AdminMembers from './components/admin/AdminMembers';
import AdminTrainers from './components/admin/AdminTrainers';
import AdminPlans from './components/admin/AdminPlans';
import RevenueAnalytics from './components/admin/RevenueAnalytics';
import EquipmentManagement from './components/admin/EquipmentManagement';
import SystemSettings from './components/admin/SystemSettings';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/contact" element={<Contact />} />
      
      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      {/* Dashboard Routes */}
      <Route element={<DashboardLayout />}>
        {/* Admin Routes */}
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/members" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminMembers />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/trainers" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminTrainers />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/plans" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminPlans />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/revenue" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <RevenueAnalytics />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/equipment" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <EquipmentManagement />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/settings" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <SystemSettings />
            </ProtectedRoute>
          } 
        />

        {/* Trainer Routes */}
        <Route 
          path="/trainer/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['trainer']}>
              <TrainerDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/trainer/members" 
          element={
            <ProtectedRoute allowedRoles={['trainer']}>
              <TrainerMembers />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/trainer/create-workout" 
          element={
            <ProtectedRoute allowedRoles={['trainer']}>
              <CreateWorkoutPlan />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/trainer/create-diet" 
          element={
            <ProtectedRoute allowedRoles={['trainer']}>
              <CreateDietPlan />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/trainer/member-progress/:memberId" 
          element={
            <ProtectedRoute allowedRoles={['trainer']}>
              <MemberProgress />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/trainer/attendance" 
          element={
            <ProtectedRoute allowedRoles={['trainer']}>
              <AttendanceManagement />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/trainer/chat" 
          element={
            <ProtectedRoute allowedRoles={['trainer']}>
              <TrainerChat />
            </ProtectedRoute>
          } 
        />

        {/* Member Routes */}
        <Route 
          path="/member/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['member']}>
              <MemberDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/member/profile" 
          element={
            <ProtectedRoute allowedRoles={['member']}>
              <Profile />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/member/membership" 
          element={
            <ProtectedRoute allowedRoles={['member']}>
              <Membership />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/member/workouts" 
          element={
            <ProtectedRoute allowedRoles={['member']}>
              <WorkoutPlans />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/member/diet" 
          element={
            <ProtectedRoute allowedRoles={['member']}>
              <DietPlan />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/member/diet-tracker" 
          element={
            <ProtectedRoute allowedRoles={['member']}>
              <DailyDietTracker />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/member/progress" 
          element={
            <ProtectedRoute allowedRoles={['member']}>
              <ProgressTracking />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/member/attendance" 
          element={
            <ProtectedRoute allowedRoles={['member']}>
              <Attendance />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/member/payments" 
          element={
            <ProtectedRoute allowedRoles={['member']}>
              <Payments />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/member/book-trainer" 
          element={
            <ProtectedRoute allowedRoles={['member']}>
              <TrainerBooking />
            </ProtectedRoute>
          } 
        />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;