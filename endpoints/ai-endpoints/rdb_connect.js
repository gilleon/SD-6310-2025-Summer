

import pgPromise from 'pg-promise';
const pgp = pgPromise();

const connection = {
    host: "localhost",
    port: 5432,
    database: "postgres",
    user: "postgres",
    password: "Ivie1313",
};

const db = pgp(connection);
export default db;
