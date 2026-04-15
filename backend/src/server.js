import dotenv from 'dotenv';
import app from './app.js';
import { initializeDatabase } from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to PostgreSQL or load schema:', error.message);
    process.exit(1);
  }
};

start();
