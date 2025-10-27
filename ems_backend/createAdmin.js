// createAdmin.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const Admin = require('./models/Admin');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

async function createAdmin() {
  const email = 'admin@college.com';
  const plainPassword = 'admin123';

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log('Admin already exists.');
    mongoose.disconnect();
    return;
  }

  const hashedPassword = await bcrypt.hash(plainPassword, 10);
  const newAdmin = new Admin({ email, password: hashedPassword });
  await newAdmin.save();

  console.log('✅ Admin created:', email);
  mongoose.disconnect();
}

createAdmin();
