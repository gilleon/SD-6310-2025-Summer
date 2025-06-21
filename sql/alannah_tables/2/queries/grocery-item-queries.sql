-- CREATE
INSERT INTO grocery_item (name, photo_id, cat_id, unit_id, qty, purchased, note)
VALUES ($1, $2, $3, $4, $5, $6, $7)
RETURNING *;

-- READ (by id)
SELECT * FROM grocery_item WHERE id = $1;

-- UPDATE (by id)
UPDATE grocery_item
SET name = $2, photo_id = $3, cat_id = $4, unit_id = $5, qty = $6, purchased = $7, note = $8
WHERE id = $1
RETURNING *;

-- DELETE (by id)
DELETE FROM grocery_item WHERE id = $1 RETURNING *;
