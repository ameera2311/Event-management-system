// models/Registration.js
const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({

  user_id: { type: String, required: true ,  unique: true}, 
  name: { type: String, required: true },
  email: { type: String, required: true },
  event: {
    event_id: { type: String, required: true },
    name: { type: String, required: true },
    location: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
  },
  registeredAt: {
    type: Date,
    default: Date.now,
  },
});


module.exports = mongoose.model('Registration', registrationSchema);


