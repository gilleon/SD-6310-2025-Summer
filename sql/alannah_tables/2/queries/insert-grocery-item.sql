INSERT INTO grocery_list (g_name, g_quantity, gcat_id, u_id, notes, p_id)
VALUES ($1, $2, $3, $4, $5, $6)
RETURNING *;