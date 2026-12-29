const express = require('express');
const coursesRouter = require('./routes/courses');

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use('/courses', coursesRouter);

app.get('/', (req, res) => {
  res.send('Course Management API is running!');
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
