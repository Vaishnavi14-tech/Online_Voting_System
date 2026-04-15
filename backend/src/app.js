------------------------*-------------------------------------------------------------------------------------------------------------------------------import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';

import adminRoutes from './routes/adminRoutes.js';
import authRoutes from './routes/authRoutes.js';
import electionRoutes from './routes/electionRoutes.js';
import resultRoutes from './routes/resultRoutes.js';
import voteRoutes from './routes/voteRoutes.js';
import { checkDatabaseConnection } from './config/db.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/health', async (req, res) => {
  const isDatabaseConnected = await checkDatabaseConnection();

  return res.status(isDatabaseConnected ? 200 : 503).json({
    server: 'ok',
    database: isDatabaseConnected ? 'ok' : 'down',
  });
});

app.use('/auth', authRoutes);
app.use('/elections', electionRoutes);
app.use('/vote', voteRoutes);
app.use('/results', resultRoutes);
app.use('/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
