// // echo "new Database()" > scripts/tmp-forbidden.js
// // file makes forbidden calls to the db to test the integrity check

// // --REMOVE-- or --COMMENT ALL--  when not testing integrity check
// import "dotenv/config";
// import pgp from "pg-promise";

// const pgPromise = pgp();

// const databaseName = process.env.DATABASE_NAME || "postgres";
// const userName = process.env.USER_NAME || "postgres";
// const password = process.env.PASSWORD;
// const host = process.env.HOST || "localhost";

// const connection = {
//   host: host,
//   port: 5432,
//   database: databaseName,
//   user: userName,
//   password: password,
//   max: 30,
// };

// const db = pgPromise(connection);

// export default db;

// console.log(
//   "This file is intentionally forbidden to test the integrity check."
// );
// // This will trigger the integrity check failure
// db.query("SELECT 1").then(() => console.log("Query executed successfully"));
// // Note: This file is not meant to be run in production, only for testing the integrity check.
// // It should be removed after the test is complete.
// // run `node scripts/check-db-integrity.js` to see the integrity check in action.
