// routes/analytics.js
const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const Registration = require('../models/registration');
const verifyToken = require('../middleware/verifyToken'); // ✅ This must point to the correct file

// ✅ Protected analytics route
router.get('/', verifyToken, async (req, res) => {
  try {
    const studentCount = await Registration.countDocuments();
    const eventCount = await Event.countDocuments();
    res.json({ studentCount, eventCount });
  } catch (err) {
    res.status(500).json({ error: 'Analytics fetch failed' });
  }
});

module.exports = router;
