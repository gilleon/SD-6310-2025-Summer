// bikesDbSetup.js - Database connection specifically for bikes project
import pgp from "pg-promise";

// Initialize pg-promise exactly once for bikes
const pgPromise = pgp({
  // You can add pg-promise options here if needed
});

// Get connection details from environment variables with safe defaults
const databaseName = process.env.DATABASE_NAME || "postgres";
const userName = process.env.USER_NAME || "postgres";
const rawPassword = process.env.PASSWORD;
const password = rawPassword ? String(rawPassword) : ""; // Force to string
const host = process.env.HOST || "localhost";

// Debug logging (remove after testing)
console.log('Bikes DB Config:', {
  host,
  database: databaseName,
  user: userName,
  password: password ? "***SET***" : "***EMPTY***",
  passwordType: typeof password
});

const connection = {
  host: host,
  port: 5432,
  database: databaseName,
  user: userName,
  password: password, // Now guaranteed to be a string
  max: 30,
};

// Create a single shared database object for bikes
const bikesDb = pgPromise(connection);

// Export the singleton database instance
export default bikesDb;