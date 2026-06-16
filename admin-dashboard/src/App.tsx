import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NGOs from './pages/NGOs';
import NGODetail from './pages/NGODetail';
import Members from './pages/Members';
import Applications from './pages/Applications';
import Activities from './pages/Activities';
import Cases from './pages/Cases';
import LocationAdmins from './pages/LocationAdmins';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import { RequireAuth } from './components/RequireAuth';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        }
      />
      <Route
        path="/ngos"
        element={
          <RequireAuth>
            <NGOs />
          </RequireAuth>
        }
      />
      <Route
        path="/ngos/:key"
        element={
          <RequireAuth>
            <NGODetail />
          </RequireAuth>
        }
      />
      <Route
        path="/members"
        element={
          <RequireAuth>
            <Members />
          </RequireAuth>
        }
      />
      <Route
        path="/applications"
        element={
          <RequireAuth>
            <Applications />
          </RequireAuth>
        }
      />
      <Route
        path="/activities"
        element={
          <RequireAuth>
            <Activities />
          </RequireAuth>
        }
      />
      <Route
        path="/cases"
        element={
          <RequireAuth>
            <Cases />
          </RequireAuth>
        }
      />
      <Route
        path="/location-admins"
        element={
          <RequireAuth>
            <LocationAdmins />
          </RequireAuth>
        }
      />
      <Route
        path="/notifications"
        element={
          <RequireAuth>
            <Notifications />
          </RequireAuth>
        }
      />
      <Route
        path="/settings"
        element={
          <RequireAuth>
            <Settings />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
