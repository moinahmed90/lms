import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import Dashboard from './components/Dashboard/Dashboard.jsx';
import LeaveForm from './components/LeaveForm/LeaveForm.jsx';
import MyRequests from './components/Requests/MyRequests.jsx';
import ApprovalWorkflow from './components/Approvals/ApprovalWorkflow.jsx';
import Reports from './components/Reports/Reports.jsx';
import SettingsPage from './components/Settings/SettingsPage.jsx';
import LogoutPage from './components/Settings/LogoutPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="apply" element={<LeaveForm />} />
        <Route path="requests" element={<MyRequests />} />
        <Route path="approvals" element={<ApprovalWorkflow />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="logout" element={<LogoutPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
