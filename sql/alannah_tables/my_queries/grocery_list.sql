
-- List all groceries:

SELECT
  gl.id,
  gl.name              AS grocery,
  gl.quantity,
  ut.unit_name         AS unit,
  gc.name              AS category,
  rc.name              AS recipe_name
FROM grocery_list AS gl
  JOIN unit_types     AS ut  ON gl.unit_type_id = ut.id
  JOIN grocery_categories AS gc ON gl.category_id = gc.id
  LEFT JOIN recipe_cards AS rc ON gl.recipe_card_id = rc.id
ORDER BY gc.name, gl.name;
