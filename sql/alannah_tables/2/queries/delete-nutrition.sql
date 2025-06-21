DELETE FROM nutrition WHERE recipe_id = $1 RETURNING *;
