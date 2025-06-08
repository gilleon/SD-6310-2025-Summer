
-- ingredients for a given recipe, in step order

SELECT
  d.step_num,
  d.instruction,
  il.component,
  il.name         AS ingredient,
  il.quantity,
  ut.unit_name    AS unit,
  il.prep_note
FROM recipe_cards AS rc
  JOIN directions     AS d  ON d.recipe_card_id = rc.id
  JOIN ingredient_list AS il ON il.direction_id = d.id
  JOIN unit_types     AS ut ON il.unit_type_id = ut.id
WHERE rc.id =  :your_recipe_id
ORDER BY d.step_num, il.id;
-- :your_recipe_id is a placeholder for the recipe card ID you want to query