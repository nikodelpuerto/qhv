const router = require('express').Router();
const Event = require('../models/Event');
const jwt = require('jsonwebtoken');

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
  const { title, description, location } = req.body;
  const event = await Event.create({ title, description, location, creator: req.userId });
  res.json(event);
});

router.get('/', async (req, res) => {
  const events = await Event.find().populate('creator','name role');
  res.json(events);
});

module.exports = router;
