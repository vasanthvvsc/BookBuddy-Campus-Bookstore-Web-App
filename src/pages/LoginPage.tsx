import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const pageStyle: React.CSSProperties = {
  minHeight: '100vh',
  background: '#f5f7ff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const card: React.CSSProperties = {
  width: 350,
  padding: 30,
  borderRadius: 12,
  background: '#fff',
  boxShadow: '0 0 15px rgba(0,0,0,0.1)',
  textAlign: 'center'
};

const input: React.CSSProperties = {
  width: '100%',
  padding: 10,
  marginBottom: 15,
  borderRadius: 6,
  border: '1px solid #ccc'
};

const btn: React.CSSProperties = {
  width: '100%',
  padding: 10,
  background: '#4756d8',
  color: '#fff',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer',
  fontWeight: 600
};

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      setError('Enter email and password');
      return;
    }

    // ADMIN LOGIN
    if (email === 'admin@bookbuddy.com' && password === 'admin123') {
      localStorage.setItem('currentUser', JSON.stringify({ email, role: 'admin' }));
     window.location.href = '/home';
      return;
    }

    // USER LOGIN
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);

    if (!user) {
      setError('Invalid credentials');
      return;
    }

    localStorage.setItem('currentUser', JSON.stringify({ email, role: 'user' }));
    window.location.href = '/home';
  };

  return (
    <div style={pageStyle}>
      <div style={card}>
        <h2>Login</h2>

        <input
          style={input}
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
        />

        <input
          style={input}
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />

        <button style={btn} onClick={handleLogin}>
          Login
        </button>

        <p style={{ marginTop: 15 }}>
          New user? <Link to="/signup">Signup</Link>
        </p>

        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>
    </div>
  );
};

export default LoginPage;