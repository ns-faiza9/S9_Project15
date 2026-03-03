import React from 'react';
import { useAuth } from '../context/AuthContext';
import StudentDashboard from '../components/StudentDashboard';
import UserDashboard from '../components/UserDashboard';

const DashboardPage = () => {
    const { user, logout } = useAuth();

    return (
        <div className="app-container">
            <nav>
                <h2>Dashboard</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Role: <strong style={{ color: 'var(--accent)' }}>{user.role}</strong></span>
                    <button onClick={logout} className="btn-primary btn" style={{ width: 'auto', padding: '0.5rem 1rem' }}>Logout</button>
                </div>
            </nav>

            <main style={{ flex: 1 }}>
                <h1 style={{
                    textAlign: 'center',
                    margin: '3rem 0',
                    fontSize: '3rem',
                    fontWeight: '800',
                    background: 'var(--sunset-gradient)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Welcome back, {user.role === 'student' ? 'Student' : 'User'}
                </h1>
                {user.role === 'student' ? <StudentDashboard /> : <UserDashboard />}
            </main>
        </div>
    );
};

export default DashboardPage;
