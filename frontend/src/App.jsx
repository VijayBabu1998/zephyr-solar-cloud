import { Routes, Route } from 'react-router-dom';
import FamilyGroups from './pages/FamilyGroups';
import Login from './pages/Login';
import PrayerRequests from './pages/PrayerRequests';
import Register from './pages/Register';
import Home from './pages/Home';
import MembersDirectory from './pages/MembersDirectory';
import Attendance from './pages/Attendance';
import Donations from './pages/Donations';
import Events from './pages/Events';
import Announcements from './pages/Announcements';
import MinistryGroups from './pages/MinistryGroups';
import ServicePlanning from './pages/ServicePlanning';
import ReportsDashboard from './pages/ReportsDashboard';
import AdminSettings from './pages/AdminSettings';

function App() {
  return (
      <Routes>
        <Route path="/families" element={<FamilyGroups />} />
        <Route path="/login" element={<Login />} />
        <Route path="/prayer-requests" element={<PrayerRequests />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/members" element={<MembersDirectory />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/donations" element={<Donations />} />
        <Route path="/events" element={<Events />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/ministry-groups" element={<MinistryGroups />} />
        <Route path="/service-planning" element={<ServicePlanning />} />
        <Route path="/reports" element={<ReportsDashboard />} />
        <Route path="/admin" element={<AdminSettings />} />
      </Routes>
  );
}

export default App;
