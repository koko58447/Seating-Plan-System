import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import MainLayout from './MainLayout';
import Login from './components/Login';
import ForgotPassword from './components/ForgotPassword';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    const handleLogin = () => {
        setIsAuthenticated(true);
        navigate('/');
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        navigate('/login');
    };

    return (
        <Routes>
            <Route 
                path="/login" 
                element={!isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/" replace />} 
            />
            <Route 
                path="/forgot-password" 
                element={!isAuthenticated ? <ForgotPassword /> : <Navigate to="/" replace />} 
            />
            <Route 
                path="/*" 
                element={isAuthenticated ? <MainLayout onLogout={handleLogout} /> : <Navigate to="/login" replace />} 
            />
        </Routes>
    );
}

export default App;