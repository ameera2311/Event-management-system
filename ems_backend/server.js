const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');



dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
const adminRoutes = require('./routes/adminRoutes');
app.use('/api/admin', adminRoutes);

const analyticsRoutes = require('./routes/analytics');
app.use('/api/analytics', analyticsRoutes);

const eventRoutes = require('./routes/events');
app.use('/api/events', eventRoutes);


/*const programRoutes = require('./routes/programs');
app.use('/api/programs', programRoutes);*/

const registrationRoutes = require('./routes/registrations');
app.use('/api/registrations', registrationRoutes);


// DB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error('DB error',err));


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
