const { Schema, model } = require('mongoose');

const userSchema = new Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['visitante', 'habitante'] },
  interests: [String],
  location: String, // simple text for now
  contact: String,
});

module.exports = model('User', userSchema);
