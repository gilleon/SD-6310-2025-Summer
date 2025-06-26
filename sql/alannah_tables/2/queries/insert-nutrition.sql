INSERT INTO nutrition (recipe_id, calories, carbs, fats, proteins)
VALUES ($1, $2, $3, $4, $5)
RETURNING *;
