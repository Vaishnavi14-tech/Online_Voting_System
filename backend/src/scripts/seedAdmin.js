import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { query } from '../config/db.js';

dotenv.config();

const run = async () => {
  const hashed = await bcrypt.hash('admin123', 10);

  await query(
    `INSERT INTO ADMIN (name, email, username, password)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (username) DO NOTHING`,
    ['System Admin', 'admin@voting.com', 'admin', hashed]
  );

  console.log('Admin seed completed. Username: admin Password: admin123');
  process.exit(0);
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
