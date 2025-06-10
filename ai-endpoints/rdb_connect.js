

import pgPromise from 'pg-promise';
const pgp = pgPromise();

const connection = {
  host:     'localhost',
  port:     5432,
  database: 'alannah',  
  user:     'alannah',
  password: '(808)286-9585'
};

const db = pgp(connection);
export default db;
