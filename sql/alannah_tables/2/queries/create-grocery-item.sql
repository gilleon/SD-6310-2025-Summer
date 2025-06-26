

-- Inserts a new grocery item
INSERT INTO grocery_item (name, cat_id, unit_id, qty, note)
VALUES ($1, $2, $3, $4, $5)
RETURNING *;
