const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  name: String,
  date: String,
  location: String,
  event_id: {
    type: String,
    unique: true
  }
});

module.exports = mongoose.models.Event || mongoose.model('Event', eventSchema);
