const express = require('express');
const path = require('path');
const fs = require('fs');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 3002;

// Servir les fichiers statiques de l'interface d'administration
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// API proxy vers le backend principal
const apiProxy = createProxyMiddleware({
  target: 'http://localhost:3001',
  changeOrigin: true,
  pathRewrite: {
    '^/api': '/api'
  }
});

app.use('/api', apiProxy);

// Route principale
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route pour l'administration
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.listen(PORT, () => {
  console.log(`Admin interface running on port ${PORT}`);
  console.log(`Access admin panel at: http://localhost:${PORT}/admin`);
});

module.exports = app;
