const express = require('express');

const app = express();
app.use(express.json());

app.get(['/health', '/heath'], (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Node.js REST API is running'
  });
});

module.exports = app;
