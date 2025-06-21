

-- Returns a single grocery_item by id
SELECT
  id,
  name,
  cat_id,
  unit_id,
  qty,
  purchased,
  note
FROM grocery_item
WHERE id = $1;
 