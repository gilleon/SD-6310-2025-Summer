-- CREATE
INSERT INTO recipe_step (recipe_id, step_no, text, timer_sec)
VALUES ($1, $2, $3, $4)
RETURNING *;

-- READ (by id)
SELECT * FROM recipe_step WHERE id = $1;

-- UPDATE (by id)
UPDATE recipe_step
SET recipe_id = $2, step_no = $3, text = $4, timer_sec = $5
WHERE id = $1
RETURNING *;

-- DELETE (by id)
DELETE FROM recipe_step WHERE id = $1 RETURNING *;
