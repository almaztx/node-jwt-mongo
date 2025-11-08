const router = require('express').Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const verify = require('../middleware/verifyJwt');

// Регистрация
router.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const candidate = await User.findOne({ email });
    if (candidate) return res.status(400).json({ msg: 'Email already used' });

    const user = await User.create({ username, email, password });
    res.json({ msg: 'User registered', id: user._id });
  } catch (e) {
    res.status(500).json({ msg: e.message });
  }
});

// Логин
router.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Bad credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ msg: 'Bad credentials' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      roles: user.roles,
      accessToken: token
    });
  } catch (e) {
    res.status(500).json({ msg: e.message });
  }
});

// Пример защищённого роута
router.get('/me', verify, async (req, res) => {
  const user = await User.findById(req.userId).select('-password, -__v');
  res.json(user);
});

module.exports = router;