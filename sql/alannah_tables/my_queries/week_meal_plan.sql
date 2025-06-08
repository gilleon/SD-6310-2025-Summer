
-- One week's meal plan

SELECT
  w.week_start_date,
  c.day_of_week,
  c.meal_time,
  rc.name                AS recipe,
  c.notes
FROM week_mp             AS w
  JOIN mp_contents       AS c  ON c.week_mp_id = w.id
  LEFT JOIN recipe_cards AS rc ON c.recipe_card_id = rc.id
WHERE w.week_start_date = '2025-08-01'
ORDER BY c.day_of_week, c.meal_time;
