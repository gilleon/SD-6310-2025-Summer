import pgp from "pg-promise";

const setupDatabase = () => {
  const databaseName = process.env.DATABASE_NAME || "alannah";
  const userName = process.env.USER_NAME || "alannah";
  const password = process.env.PASSWORD || "(808)286-9585";
  const host = process.env.HOST || "https://sd-6310-2025-summer-express-app.onrender.com";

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
