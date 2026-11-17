
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.json({
    message: 'Medical Hall Booking API is running!'
  });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const appointmentRoutes = require('./routes/appointmentRoutes');

app.use('/api/appointments', appointmentRoutes);