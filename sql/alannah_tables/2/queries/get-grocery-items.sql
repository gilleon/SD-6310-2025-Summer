

-- Returns all grocery items, ordered by purchased status then name
SELECT
  id,
  name,
  cat_id,
  unit_id,
  qty,
  purchased,
  note
FROM grocery_item
ORDER BY purchased, name;

