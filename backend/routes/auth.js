const router = require('express').Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const sign = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
const payload = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });

// Sign up: anyone can be a student or a company. Admin is created only by "npm run seed".
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, role, branch, year, cgpa } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Name, email and password are required' });
    if (await User.findOne({ email }))
      return res.status(409).json({ message: 'Email already registered' });
    const safeRole = role === 'company' ? 'company' : 'student';
    const user = await User.create({ name, email, password, branch, year, cgpa, role: safeRole });
    res.status(201).json({ token: sign(user._id), user: payload(user) });
  } catch (e) { next(e); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: 'Invalid email or password' });
    res.json({ token: sign(user._id), user: payload(user) });
  } catch (e) { next(e); }
});

router.get('/me', protect, (req, res) => res.json({ user: payload(req.user) }));

module.exports = router;
