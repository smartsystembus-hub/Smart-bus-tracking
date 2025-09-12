// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import MainLayout from './components/MainLayout';

// Import your page components
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard'; // Import the new Dashboard component
import BusSearch from './pages/BusSearch';
import BusSeatBook from './pages/BusSeatBook';
import BusTrack from './pages/BusTrack';
import MyBookedSeats from './pages/MyBookedSeats';
import ResetPassword from './pages/ResetPassword.jsx';

// PrivateRoute component to protect routes
const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? <MainLayout>{children}</MainLayout> : <Navigate to="/login" />;
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

const AppContent = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* The dashboard is now the default landing page */}
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />

        {/* Other protected routes */}
        <Route path="/search" element={<PrivateRoute><BusSearch /></PrivateRoute>} />
        <Route path="/book" element={<PrivateRoute><BusSeatBook /></PrivateRoute>} />
        <Route path="/track" element={<PrivateRoute><BusTrack /></PrivateRoute>} />
        <Route path="/my-booked-seats" element={<PrivateRoute><MyBookedSeats /></PrivateRoute>} />

        {/* Default path redirects to the dashboard for authenticated users */}
        <Route path="/" element={user ? <Navigate to="/search" /> : <Navigate to="/login" />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;