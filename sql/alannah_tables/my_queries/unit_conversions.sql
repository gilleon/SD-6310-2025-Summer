
-- convert an ingredient amount to a base unit

SELECT
  il.name,
  il.quantity,
  ut.unit_name,
  (il.quantity * ut.conversion_to_base) AS quantity_in_base
FROM ingredient_list                    AS il
  JOIN unit_types                       AS ut ON il.unit_type_id = ut.id
WHERE il.recipe_card_id = :your_recipe_id;
