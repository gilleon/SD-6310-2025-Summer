INSERT INTO category (name, type)
VALUES ($1, $2)
RETURNING *;
