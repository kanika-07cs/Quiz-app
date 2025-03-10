import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './AppRoutes';

const App = () => {
    const [user, setUser] = useState(null);

    // Check localStorage on page load
    useEffect(() => {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const role = localStorage.getItem('role');
        if (isLoggedIn && role) {
            setUser(role); // Set the user role if logged in
        }
    }, []);

    const handleLogin = (role) => {
        setUser(role); // Update the user role on login
    };

    return (
        <Router>
            <AppRoutes user={user} handleLogin={handleLogin} />
        </Router>
    );
};

export default App;