import './env.js';
import express from "express";
import patientRoutes from './routes/patientRoutes.js';
//import employeeRoutes from './routes/employeeRoutes.js';
//import bookingRoutes from './routes/bookingRoutes.js';

// Exit if environment variables are missing
if (!process.env.DATABASE_URL || !process.env.JWT_SECRET || !process.env.PORT){
  console.log(`Database Url : ${process.env.DATABASE_URL }, JWT Secret : ${process.env.JWT_SECRET}, Port : ${process.env.PORT}`);
  console.error('Missing required environment variables. Please check your .env file.');
  process.exit(1);
}

const app = express();
app.use(express.json()); // Parse JSON bodies

// Routes
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/patients', patientRoutes);
//app.use('/api/employees', employeeRoutes);
//app.use('/api/bookings', bookingRoutes);

// Unhandled routes
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}`});
});

app.listen(process.env.PORT, () => {
  console.log(`API listening on http://localhost:${process.env.PORT}`);
});