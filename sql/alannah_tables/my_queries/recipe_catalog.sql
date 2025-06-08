
-- recipe catalog w/ category & nutrition facts

SELECT
  rc.id,
  rc.name          AS recipe,
  cat.name         AS recipe_category,
  nf.calories,
  nf.carbs,
  nf.fats,
  nf.proteins
FROM recipe_cards     AS rc
  JOIN recipe_categories AS cat ON rc.category_id = cat.id
  LEFT JOIN nutrition_facts  AS nf  ON nf.recipe_card_id = rc.id
ORDER BY cat.name, rc.name;
