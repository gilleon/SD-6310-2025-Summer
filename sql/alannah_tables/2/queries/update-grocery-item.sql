

-- Updates fields on an existing grocery_item
UPDATE grocery_item
SET
  name      = COALESCE($2, name),
  cat_id    = COALESCE($3, cat_id),
  unit_id   = COALESCE($4, unit_id),
  qty       = COALESCE($5, qty),
  purchased = COALESCE($6, purchased),
  note      = COALESCE($7, note)
WHERE id = $1
RETURNING *;
