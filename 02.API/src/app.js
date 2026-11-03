import express from "express";
import userRoutes from './routes/userRoutes.js';
//import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/users', userRoutes);

//app.use(notFound);
//app.use(errorHandler);

export default app;








