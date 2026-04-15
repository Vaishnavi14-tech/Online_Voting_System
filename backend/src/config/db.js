import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import pkg from 'pg';
import { fileURLToPath } from 'url';

dotenv.config();

const { Pool } = pkg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const schemaPath = path.resolve(__dirname, '../../../database/schema.sql');

export let pool;

const getDatabaseUrl = () => {
  const { DATABASE_URL } = process.env;

  if (!DATABASE_URL) {
    throw new Error('DATABASE_URL is missing. Add it to backend/.env file.');
  }

  return DATABASE_URL;
};

const getParsedConnection = () => {
  const connectionString = getDatabaseUrl();
  const parsed = new URL(connectionString);
  const databaseName = decodeURIComponent(parsed.pathname.replace(/^\//, ''));

  if (!databaseName) {
    throw new Error('DATABASE_URL must include a database name in the path.');
  }

  return { connectionString, parsed, databaseName };
};

const ensureDatabaseExists = async () => {
  const { parsed, databaseName } = getParsedConnection();
  const adminDbUrl = new URL(parsed.toString());
  adminDbUrl.pathname = '/postgres';

  const adminPool = new Pool({ connectionString: adminDbUrl.toString() });

  try {
    const existsResult = await adminPool.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [databaseName]
    );

    if (existsResult.rowCount === 0) {
      const safeDbName = databaseName.replace(/"/g, '""');
      await adminPool.query(`CREATE DATABASE "${safeDbName}"`);
    }
  } finally {
    await adminPool.end();
  }
};

const connectPool = async () => {
  const { connectionString } = getParsedConnection();
  pool = new Pool({ connectionString });
  await pool.query('SELECT 1');
  console.log('Database Connected Successfully');
};

const loadSchema = async () => {
  const schemaSql = await fs.readFile(schemaPath, 'utf-8');
  await pool.query(schemaSql);
  console.log('Schema Loaded');
};

export const initializeDatabase = async () => {
  await ensureDatabaseExists();
  await connectPool();
  await loadSchema();
};

export const query = async (text, params = []) => {
  if (!pool) {
    throw new Error('Database pool is not initialized.');
  }

  return pool.query(text, params);
};

export const checkDatabaseConnection = async () => {
  if (!pool) {
    return false;
  }

  try {
    await pool.query('SELECT 1');
    return true;
  } catch (error) {
    return false;
  }
};

export const closeDatabase = async () => {
  if (pool) {
    await pool.end();
    pool = undefined;
  }
};
