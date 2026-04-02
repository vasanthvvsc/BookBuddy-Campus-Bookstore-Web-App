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

const SignupPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!email || !password) {
      setMsg('Please fill all fields');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Prevent duplicate accounts
    const exists = users.find((u: any) => u.email === email);
    if (exists) {
      setMsg('User already exists. Please login.');
      return;
    }

    users.push({ email, password });
    localStorage.setItem('users', JSON.stringify(users));

    setMsg('Signup successful! Redirecting to login...');

    setTimeout(() => {
      navigate('/');
    }, 1200);
  };

  return (
    <div style={pageStyle}>
      <div style={card}>
        <h2>Signup</h2>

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

        <button style={btn} onClick={handleSignup}>
          Signup
        </button>

        <p style={{ marginTop: 15 }}>
          Already have an account? <Link to="/">Login</Link>
        </p>

        {msg && <p style={{ color: '#4756d8' }}>{msg}</p>}
      </div>
    </div>
  );
};

export default SignupPage;