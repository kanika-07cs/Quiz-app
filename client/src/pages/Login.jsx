import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/login.css';

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/login", { username, password });
    
            onLogin(res.data.role); // Pass the role to the parent component
    
            // Save login state to localStorage
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("role", res.data.role);
            localStorage.setItem("username", username); // Store username
    
            navigate(res.data.role === "user" ? "/user" : "/admin");
        } catch (err) {
            setError("Invalid credentials");
        }
    };    
    

    return (
        <div className='main'>
            <h1 className='head'>Login</h1>
            <form onSubmit={handleSubmit} className='tbl'>
                <input
                    className='enter'
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    className='enter'
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit" className='login'>Login</button>
            </form>
            {error && <p>{error}</p>}
        </div>
    );
};

export default Login;
