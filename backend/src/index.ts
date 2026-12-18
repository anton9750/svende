import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import { userRoutes } from './routes/userRoutes.js';
import { teamRoutes } from './routes/teamRoutes.js';
import { authRoutes } from './routes/authRoutes.js';
import { bookingRoutes } from './routes/bookingRoutes.js';
import { ratingRoutes } from './routes/ratingRoutes.js';
import path from 'path'

const PORT = Number(process.env.PORT) || Number(process.env.SERVERPORT) || 3000;

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cors())

// Gør public-mappen tilgængelig som statisk
// #note - process.cwd() (the project root, where `npm run dev`/`npm start`
// is invoked from) rather than __dirname: __dirname nests one level deeper
// in the compiled build (dist/src/) than in dev (src/), so it would point
// at two different, wrong, folders depending on which one is running.
app.use('/images', express.static(path.join(process.cwd(), 'assets')));


app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/ratings', ratingRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
