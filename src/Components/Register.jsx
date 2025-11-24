import React, { useState } from 'react';
import './Login.css';

const Register = ({ setPage }) => {
    const [id, setId] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Password validation logic
    const passwordValidation = (p) => ({
        hasCapital: /[A-Z]/.test(p),
        hasSmall: /[a-z]/.test(p),
        hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(p),
        hasMinLength: p.length >= 8,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        const validation = passwordValidation(password);
        if (!Object.values(validation).every(Boolean)) {
            setError('Password does not meet all requirements.');
            return;
        }

        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];

        // Check for duplicate username
        if (users.some((u) => u.username === username)) {
            setError('Username already exists. Please choose another.');
            return;
        }

        // Create new user
        const newUser = { id, username, password, role, registeredActivities: [] };

        // Save to localStorage
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        // Reset form
        setId('');
        setUsername('');
        setPassword('');
        setSuccess('Registration successful! Please log in.');
    };

    const validation = passwordValidation(password);

    return (
        <div className="form-container">
            <form onSubmit={handleSubmit}>
                <h2>ActivityHub Register</h2>

                <div className="input-group">
                    <label>Role</label>
                    <select value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="user">Student</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                <div className="input-group">
                    <label>ID Number</label>
                    <input
                        type="text"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        placeholder="Enter your ID number"
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter a username"
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter a strong password"
                        required
                    />

                    <ul className="password-hints">
                        <li className={validation.hasMinLength ? 'valid' : ''}>
                            Minimum 8 characters
                        </li>
                        <li className={validation.hasCapital ? 'valid' : ''}>
                            At least one capital letter
                        </li>
                        <li className={validation.hasSmall ? 'valid' : ''}>
                            At least one small letter
                        </li>
                        <li className={validation.hasSpecial ? 'valid' : ''}>
                            At least one special character
                        </li>
                    </ul>
                </div>

                {error && <p className="error-message">{error}</p>}
                {success && <p className="success-message">{success}</p>}

                <button type="submit">Register</button>

                <p>
                    Already have an account?{' '}
                    <span className="link" onClick={() => setPage('login')}>
                        Login
                    </span>
                </p>
            </form>
        </div>
    );
};

export default Register;
