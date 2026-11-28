import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

// Auth pages
import Login from './pages/auth/Login';
import AdminLogin from './pages/auth/AdminLogin';
import ForgotPassword from './pages/auth/ForgotPassword';
import VerifyOtp from './pages/auth/VerifyOtp';
import ResetPassword from './pages/auth/ResetPassword';
import ChangePassword from './pages/auth/ChangePassword';

// Voter pages
import Home from './pages/voter/Home';
import ElectionDetail from './pages/voter/ElectionDetail';
import VoteConfirmation from './pages/voter/VoteConfirmation';
import PastResults from './pages/voter/PastResults';

// Admin pages
import Dashboard from './pages/admin/Dashboard';
import CreateElection from './pages/admin/CreateElection';
import ManageElections from './pages/admin/ManageElections';
import ManageVoters from './pages/admin/ManageVoters';
import Results from './pages/admin/Results';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/change-password" element={<ChangePassword />} />

        {/* Voter routes */}
        <Route path="/home" element={<ProtectedRoute role="VOTER"><Home /></ProtectedRoute>} />
        <Route path="/election/:electionId" element={<ProtectedRoute role="VOTER"><ElectionDetail /></ProtectedRoute>} />
        <Route path="/vote-confirmation" element={<ProtectedRoute role="VOTER"><VoteConfirmation /></ProtectedRoute>} />
        <Route path="/past-results" element={<ProtectedRoute role="VOTER"><PastResults /></ProtectedRoute>} />

        {/* Admin routes */}
        <Route path="/admin/dashboard" element={<ProtectedRoute role="ADMIN"><Dashboard /></ProtectedRoute>} />
        <Route path="/admin/create-election" element={<ProtectedRoute role="ADMIN"><CreateElection /></ProtectedRoute>} />
        <Route path="/admin/manage-elections" element={<ProtectedRoute role="ADMIN"><ManageElections /></ProtectedRoute>} />
        <Route path="/admin/manage-voters" element={<ProtectedRoute role="ADMIN"><ManageVoters /></ProtectedRoute>} />
        <Route path="/admin/results" element={<ProtectedRoute role="ADMIN"><Results /></ProtectedRoute>} />

        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
