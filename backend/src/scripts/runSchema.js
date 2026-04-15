import dotenv from 'dotenv';
import { closeDatabase, initializeDatabase } from '../config/db.js';

dotenv.config();

const run = async () => {
  try {
    await initializeDatabase();
    console.log('Schema bootstrap completed successfully.');
  } catch (error) {
    console.error('Schema bootstrap failed:', error.message);
    process.exitCode = 1;
  } finally {
    await closeDatabase();
  }
};

run();
