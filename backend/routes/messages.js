const router = require('express').Router();
const jwt = require('jsonwebtoken');
const Message = require('../models/Message');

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

router.post('/', auth, async (req, res) => {
  const { to, content } = req.body;
  const msg = await Message.create({ from: req.userId, to, content });
  res.json(msg);
});

router.get('/:userId', auth, async (req, res) => {
  const messages = await Message.find({ $or: [
    { from: req.userId, to: req.params.userId },
    { from: req.params.userId, to: req.userId }
  ]}).sort({ createdAt: 1 });
  res.json(messages);
});

module.exports = router;
