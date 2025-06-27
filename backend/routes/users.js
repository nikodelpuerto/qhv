const router = require('express').Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

function auth(req, res, next) {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    const data = jwt.verify(token.split(' ')[1], process.env.JWT_SECRET || 'secret');
    req.userId = data.id;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Token inválido' });
  }
}

// obtener usuario actual
router.get('/me', auth, async (req, res) => {
  const user = await User.findById(req.userId);
  res.json(user);
});

// simple búsqueda de match por intereses compartidos
router.get('/match', auth, async (req, res) => {
  const me = await User.findById(req.userId);
  const others = await User.find({ _id: { $ne: me._id }, interests: { $in: me.interests } });
  res.json(others);
});

module.exports = router;
