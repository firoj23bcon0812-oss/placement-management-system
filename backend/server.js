require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');

if (!process.env.JWT_SECRET) {
  console.error('❌ JWT_SECRET is missing in backend/.env - login will not work.');
  process.exit(1);
}
if (process.env.JWT_SECRET.startsWith('change_this'))
  console.warn('⚠️  JWT_SECRET is still the placeholder. Use a long random string before deploying.');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => res.json({ status: 'OK' }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/jobs', require('./routes/jobs'));
app.use('/api/applications', require('./routes/applications'));

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5000;
connectDB();
app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));
