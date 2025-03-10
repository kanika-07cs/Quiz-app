import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ResultPage from './pages/ResultPage';
import History from './pages/History'; // Import History Page


const AppRoutes = ({ user, handleLogin }) => {
    return (
        <Routes>
            <Route path="/" element={<Login onLogin={handleLogin} />} />
            
            <Route
                path="/user"
                element={user === 'user' ? <UserDashboard /> : <Navigate to="/" />}
            />
            <Route
                path="/admin"
                element={user === 'admin' ? <AdminDashboard /> : <Navigate to="/" />}
            />
            <Route path="/result" element={<ResultPage />} />

            {/* History Page Route - Only Accessible to Logged-in Users */}
            <Route
                path="/history"
                element={user ? <History /> : <Navigate to="/" />}
            />
        </Routes>
    );
};

export default AppRoutes;
