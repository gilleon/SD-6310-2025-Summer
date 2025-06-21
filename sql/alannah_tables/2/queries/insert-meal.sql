INSERT INTO meal (name, slot)
VALUES ($1, $2)
RETURNING *;
