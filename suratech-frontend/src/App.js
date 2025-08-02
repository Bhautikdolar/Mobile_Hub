import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ListPage from './pages/ListPage';
import DetailPage from './pages/DetailPage';
import AddPage from './pages/AddPage';
import MyListingsPage from './pages/MyListingsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminLayout from './pages/AdminLayout';
import AdminDashboard from './pages/AdminDashboard';
import AdminManageListingsPage from './pages/AdminManageListingsPage';
import AdminManageUsersPage from './pages/AdminManageUsersPage';
import AdminViewMessagesPage from './pages/AdminViewMessagesPage';
import AdminManageOrdersPage from './pages/AdminManageOrdersPage';
import AdminLoginPage from './pages/AdminLoginPage';
import MyOrdersPage from './pages/MyOrdersPage';
import ContactUsPage from './pages/ContactUsPage';
import './App.css';

// For regular logged-in users (e.g., to add a listing)
const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  if (!user) {
    return <Navigate to="/login" />;
  }
  return children;
};

// Specifically for admin users
const AdminProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  if (!user || user.role !== 'admin') {
    return <Navigate to="/" />; // Redirect non-admins to home
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <Navbar />
        <main className="main-container">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/phones" element={<ListPage />} />
            <Route path="/phone/:id" element={<DetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/contact" element={<ContactUsPage />} />
            
            {/* Protected Routes for Logged-in Users */}
            <Route path="/add" element={<ProtectedRoute><AddPage /></ProtectedRoute>} />
            <Route path="/edit/:id" element={<ProtectedRoute><AddPage /></ProtectedRoute>} />
            <Route path="/my-listings" element={<ProtectedRoute><MyListingsPage /></ProtectedRoute>} />
            <Route path="/my-orders" element={<ProtectedRoute><MyOrdersPage /></ProtectedRoute>} />

            {/* Protected Routes for Admin Users */}
            <Route 
              path="/admin" 
              element={<AdminProtectedRoute><AdminLayout /></AdminProtectedRoute>}
            >
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="manage-listings" element={<AdminManageListingsPage />} />
              <Route path="manage-users" element={<AdminManageUsersPage />} />
              <Route path="messages" element={<AdminViewMessagesPage />} />
              <Route path="orders" element={<AdminManageOrdersPage />} />
              {/* Redirect /admin to the dashboard by default */}
              <Route index element={<Navigate to="dashboard" />} />
            </Route>
          </Routes>
        </main>
      </div>
    </AuthProvider>
  );
}

export default App;
