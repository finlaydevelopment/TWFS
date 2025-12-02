import React, { useState } from 'react';
import './Login.css';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async () => {
        try {
            const response = await fetch('http://localhost:4000/admin/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();
            console.log(data); // Log the response for debugging
    
            if (data.success) {
                localStorage.setItem('auth-token', data.token);
                window.location.href = '/admin/dashboard'; // redirect to admin dashboard
            } else {
                setError(data.errors); // Set error message
            }
        } catch (error) {
            setError('An error occurred. Please try again.');
            console.error("Login error:", error); // Log the error for debugging
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Admin Login</h2>
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                />
                {error && <p className="error-message">{error}</p>} {/* Conditionally render error message */}
                <button onClick={handleLogin}>Login</button>
            </div>
        </div>
    );
};

export default AdminLogin;