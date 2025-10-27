const express = require('express');
const router = express.Router();
const Registration = require('../models/registration');
const sendEmail = require('../utils/sendEmail');

const crypto = require('crypto');




router.get('/test-email', async (req, res) => {
  try {
    await sendEmail(
      'ameerabanu2311@gmail.com',
      '✅ Test Email from EMS App',
      '<p>This is a test email from the EMS backend.</p>'
    );
    res.send('✅ Test email sent successfully!');
  } catch (err) {
    console.error('❌ Test email error:', err);
    res.status(500).send('❌ Failed to send test email.');
  }
});
// GET all registrations
router.get('/', async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ createdAt: -1 });
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch registrations' });
  }
});

// POST - Register a student and send email
router.post('/', async (req, res) => {
  try {
    const { name, email, event } = req.body;

    const newRegistration = new Registration({
     user_id: `USER-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,

      name,
      email,
      event: {
        event_id: event.event_id,
        name: event.name,
        location: event.location,
        date: event.date,
        time: event.time,
      },
    });

    await newRegistration.save();

    // ✅ Prepare and send email
    const emailContent = `
      <div style="font-family: Arial, sans-serif;">
        <h3>Hello ${name},</h3>
        <p>Thank you for registering! Here are your event details:</p>
        <ul>
          <li><strong>Event:</strong> ${event.name}</li>
          <li><strong>ID:</strong> ${event.event_id}</li>
          <li><strong>Location:</strong> ${event.location}</li>
          <li><strong>Date:</strong> ${event.date}</li>
          <li><strong>Time:</strong> ${event.time}</li>
        </ul>
        <p><strong>Your Unique Registration ID:</strong> <code>${newRegistration.user_id}</code></p>
        <p>We look forward to seeing you there!</p>
        <p><em>EMS Team</em></p>
      </div>
    `;

    await sendEmail(email, `📢 Registration Confirmed for ${event.name}`, emailContent);

    res.status(201).json({ message: 'Registered and email sent successfully!' });
    
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Registration failed', error });
  }
});





module.exports = router;
