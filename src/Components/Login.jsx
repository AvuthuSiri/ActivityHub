import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin, setPage }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');
    const [error, setError] = useState('');

    
    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        const foundUser = users.find(
            (u) => u.username === username && u.password === password && u.role === role
        );

        if (foundUser) {
            onLogin(foundUser);
        } else {
            setError('Invalid credentials or role.');
        }
    };


    return (
        <div className="form-container">
            <form onSubmit={handleSubmit}>
                <h1>Welcome to ActivityHub</h1>
                
                <div className="input-group">
                    <label>{role === 'user' ? 'Username' : 'Username'}</label>
                    <input 
                        type="text" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        required 
                    />
                </div>
                <div className="input-group">
                    <label>Password</label>
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                    />
                </div>
                <div className="input-group">
                    <label>Role</label>
                    <select value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
                {error && <p className="error-message">{error}</p>}
                <button type="submit">Login</button>
                <p>Don't have an account? <span className="link" onClick={() => setPage('register')}>Register</span></p>
            </form>
        </div>
    );
};

export default Login;
