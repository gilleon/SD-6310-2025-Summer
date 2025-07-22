import 'dotenv/config';
import pgp from "pg-promise";

const pgPromise = pgp({
  error: (err, e) => {
    console.error('Database error:', err);
    if (e.cn) {
      console.error('Connection:', e.cn);
    }
    if (e.query) {
      console.error('Query:', e.query);
    }
  }
});

const databaseName = process.env.DATABASE_NAME || "postgres";
const userName = process.env.USER_NAME || "postgres";
const password = process.env.PASSWORD;
const host = process.env.HOST || "localhost";

if (!password) {
  console.error('Database password not provided in environment variables');
  process.exit(1);
}

const connection = {
  host: host,
  port: 5432,
  database: databaseName,
  user: userName,
  password: password,
  max: 30,
  connectionTimeoutMillis: 5000,
  idleTimeoutMillis: 30000,
};

const db = pgPromise(connection);

async function validateConnection() {
  try {
    await db.connect();
    console.log('Database connection successful');
  } catch (error) {
    console.error('Failed to connect to database:', error.message);
    process.exit(1);
  }
}

validateConnection();

export default db;
