import pgp from "pg-promise";

const setupDatabase = () => {
  const databaseName = process.env.DATABASE_NAME || "postgres";
  const userName = process.env.USER_NAME || "postgres";
  const password = process.env.PASSWORD || "";
  const host = process.env.HOST || "localhost";

  const connection = {
    host: host,
    port: 5432,
    database: databaseName,
    user: userName,
    password: password,
    max: 30,
  };

  const db = pgp()(connection);
  return db;
};

export default setupDatabase;
