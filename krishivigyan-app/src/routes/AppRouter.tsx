import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Shell from '../components/layout/Shell';
import { ProtectedRoute } from '../components/common/ProtectedRoute';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Dashboard from '../pages/Dashboard';
import CropHub from '../pages/CropHub';
import CropDetail from '../pages/CropDetail';
import VaniChat from '../pages/VaniChat';
import MarketHub from '../pages/MarketHub';
import LandAnalyzer from '../pages/LandAnalyzer';
import Scanner from '../pages/Scanner';
import Economics from '../pages/Economics';
import Forecast from '../pages/Forecast';
import Settings from '../pages/Settings';
import Profile from '../pages/Profile';
import Admin from '../pages/Admin';
import More from '../pages/More';
import CultivationDashboard from '../pages/CultivationDashboard';
import DailyLog from '../pages/DailyLog';

export default function AppRouter() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<ProtectedRoute><Shell /></ProtectedRoute>}>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/crops" element={<CropHub />} />
          <Route path="/crop/:id" element={<CropDetail />} />
          <Route path="/vani" element={<VaniChat />} />
          <Route path="/market" element={<MarketHub />} />
          <Route path="/land-analyzer" element={<LandAnalyzer />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/economics" element={<Economics />} />
          <Route path="/forecast" element={<Forecast />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/more" element={<More />} />
          <Route path="/cultivation" element={<CultivationDashboard />} />
          <Route path="/daily-log" element={<DailyLog />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}
