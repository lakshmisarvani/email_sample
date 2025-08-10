import React from 'react';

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

const Home = () => {
  return (
    <div style={pastelBg}>
      <div style={cardStyle}>
        <div style={titleStyle}>Welcome to the Home Page!</div>
        <p style={{ fontSize: 20, color: '#353866', marginTop: 12 }}>You are logged in.</p>
      </div>
    </div>
  );
};

export default Home;