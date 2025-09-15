const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());

const gatewayAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

app.use('/api/auth', createProxyMiddleware({ target: 'http://backend:5000', changeOrigin: true }));
app.use('/api/email', gatewayAuth, createProxyMiddleware({ target: 'http://backend:5000', changeOrigin: true }));

app.listen(8000, () => console.log('API Gateway on port 8000'));