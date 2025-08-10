import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const pastelBg = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #f8fafc 0%, #e3e6ff 100%)',
};

const cardStyle = {
  maxWidth: 400,
  width: '100%',
  borderRadius: 18,
  boxShadow: '0 4px 32px rgba(100, 100, 200, 0.08)',
  background: 'rgba(255,255,255,0.96)',
  padding: 30,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

const titleStyle = {
  textAlign: 'center',
  color: '#6a7bbd',
  marginBottom: 20,
  fontFamily: 'cursive',
  fontSize: 32,
  fontWeight: 700,
};

const formStyle = {
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
};

const inputStyle = {
  borderRadius: 8,
  background: '#f7f9ff',
  border: '1px solid #d3d4f6',
  padding: '12px 14px',
  marginBottom: 18,
  fontSize: 16,
  outline: 'none',
};

const buttonStyle = {
  background: '#aad7ea',
  border: 'none',
  color: '#353866',
  fontWeight: 600,
  borderRadius: 8,
  width: '100%',
  height: 40,
  marginTop: 10,
  cursor: 'pointer',
  fontSize: 17,
  boxShadow: '0 2px 12px #e3e6ff',
};

const linkStyle = {
  color: '#a6a2d4',
  fontWeight: 500,
  textDecoration: 'none',
};

const msgStyle = (msg) => ({
  margin: '18px 0 0',
  color: msg && msg.toLowerCase().includes('success') ? '#53b6a8' : '#d67272',
  textAlign: 'center',
  fontWeight: 500,
  fontFamily: 'cursive',
});

const Login = () => {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email });
      setMsg(res.data.msg);
      setTimeout(() => navigate('/otp', { state: { email } }), 1200);
    } catch (err) {
      setMsg(err?.response?.data?.msg || 'Error');
    }
    setLoading(false);
  };

  return (
    <div style={pastelBg}>
      <div style={cardStyle}>
        <div style={titleStyle}>Login</div>
        <form style={formStyle} onSubmit={handleSubmit} autoComplete="off">
          <label htmlFor="email" style={{ marginBottom: 5, color: '#5c5f7c', fontWeight: 500 }}>Email</label>
          <input
            id="email"
            type="email"
            placeholder="Email"
            style={inputStyle}
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <button type="submit" style={buttonStyle} disabled={loading}>
            {loading ? 'Processing...' : 'Submit Email'}
          </button>
        </form>
        {msg && <p style={msgStyle(msg)}>{msg}</p>}
        <p style={{ textAlign: 'center', marginTop: 18 }}>
          Don't have an account?{' '}
          <Link to="/register" style={linkStyle}>Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;