import React from "react";
import { Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import DashboardPage from "./pages/DashboardPage";
import StudentProfilePage from "./pages/StudentProfilePage";
import AppointmentsPage from "./pages/AppointmentsPage";
import VaccinationPage from "./pages/VaccinationPage";
import MedicalRecordsPage from "./pages/MedicalRecordsPage";
import NotificationPage from "./pages/NotificationPage";
import HealthDeclarationPage from "./pages/HealthDeclarationPage";
import StudentDashboardPage from "./pages/StudentDashboardPage";
import StudentChatPage from "./pages/StudentChatPage";

import StaffDashboardPage from "./pages/staff/StaffDashboardPage";
import AppointmentsManagePage from "./pages/staff/AppointmentsManagePage";
import MedicalRecordsManagePage from "./pages/staff/MedicalRecordsManagePage";
import VaccinationManagePage from "./pages/staff/VaccinationManagePage";
import HealthAlertsPage from "./pages/staff/HealthAlertsPage";
import ReportsPage from "./pages/staff/ReportsPage";
import StaffChatPage from "./pages/staff/StaffChatPage";

import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import UserManagementPage from "./pages/admin/UserManagementPage";
import AdminLogsPage from "./pages/admin/AdminLogsPage";
import SecurityPage from "./pages/admin/SecurityPage";

import FamilyLayout from "./layouts/FamilyLayout";
import FamilyDashboardPage from "./pages/family/FamilyDashboardPage";
import FamilyMedicalRecordsPage from "./pages/family/FamilyMedicalRecordsPage";
import FamilyVaccinationPage from "./pages/family/FamilyVaccinationPage";
import FamilyAppointmentsPage from "./pages/family/FamilyAppointmentsPage";
import FamilyNotificationsPage from "./pages/family/FamilyNotificationsPage";


import ProtectedRoute from "./components/ProtectedRoute";
import StudentLayout from "./layouts/StudentLayout";
import StaffLayout from "./layouts/StaffLayout";
import AdminLayout from "./layouts/AdminLayout";



function App() {
  return (
    <Routes>
      {/* Route công khai */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Route có sidebar – dành cho student */}
      <Route element={<ProtectedRoute />}>
        <Route element={<StudentLayout />}>
          <Route path="/" element={<StudentDashboardPage />} />
          <Route path="/profile" element={<StudentProfilePage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/vaccinations" element={<VaccinationPage />} />
          <Route path="/medical-records" element={<MedicalRecordsPage />} />
          <Route path="/notifications" element={<NotificationPage />} />
          <Route path="/health-declaration" element={<HealthDeclarationPage />} /> 
          <Route path="/chat" element={<StudentChatPage />} />

        </Route>
      </Route>

      {/* Staff dashboard */}
      <Route element={<ProtectedRoute />}>
        <Route element={<StaffLayout />}>
          <Route path="/staff/dashboard" element={<StaffDashboardPage />} />
          <Route path="/staff/appointments" element={<AppointmentsManagePage />} />
          <Route path="/staff/medical-records" element={<MedicalRecordsManagePage />} />
          <Route path="/staff/vaccinations" element={<VaccinationManagePage />} />
          <Route path="/staff/alerts" element={<HealthAlertsPage />} />
          <Route path="/staff/reports" element={<ReportsPage />} />
          <Route path="/staff/chat" element={<StaffChatPage />} />

        </Route>
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/users" element={<UserManagementPage />} />
          <Route path="/admin/logs" element={<AdminLogsPage />} />
          <Route path="/admin/security" element={<SecurityPage />} />

      </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
  <Route element={<FamilyLayout />}>
    <Route path="/family/dashboard" element={<FamilyDashboardPage />} />
    <Route path="/family/medical-records" element={<FamilyMedicalRecordsPage />} />
    <Route path="/family/vaccinations" element={<FamilyVaccinationPage />} />
    <Route path="/family/appointments" element={<FamilyAppointmentsPage />} />
    <Route path="/family/notifications" element={<FamilyNotificationsPage />} />
  </Route>
</Route>
      </Routes>
  );
}

export default App;
