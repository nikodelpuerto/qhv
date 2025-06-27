const { Schema, model } = require('mongoose');

const eventSchema = new Schema({
  title: String,
  description: String,
  location: String,
  creator: { type: Schema.Types.ObjectId, ref: 'User' },
});

module.exports = model('Event', eventSchema);
