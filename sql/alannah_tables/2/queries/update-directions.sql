UPDATE recipe_step
SET step_no = $2, text = $3, timer_sec = $4
WHERE id = $1
RETURNING *;
