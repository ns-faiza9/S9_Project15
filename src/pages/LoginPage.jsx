import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        if (username.toLowerCase().startsWith('user')) {
            if (password === 'user123') {
                login('user');
                navigate('/dashboard');
            } else {
                setError('Invalid password for user account.');
            }
        } else {
            // Student case
            if (password === `${username}123`) {
                login('student');
                navigate('/dashboard');
            } else {
                setError('Invalid credentials for student account.');
            }
        }
    };

    return (
        <div className="login-page">
            <div className="glass-card">
                <h1 style={{
                    marginBottom: '2rem',
                    textAlign: 'center',
                    background: 'var(--sunset-gradient)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontSize: '2.5rem',
                    fontWeight: '800'
                }}>Nconnect</h1>
                <form onSubmit={handleLogin}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Username</label>
                        <input
                            type="text"
                            className="role-select"
                            style={{ height: 'auto', padding: '0.8rem' }}
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Password</label>
                        <input
                            type="password"
                            className="role-select"
                            style={{ height: 'auto', padding: '0.8rem' }}
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    {error && <p style={{ color: '#ff4d4d', marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}
                    <button type="submit" className="btn btn-primary">Login Now</button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
