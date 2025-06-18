
-- One week's meal plan

SELECT
  w.week_start_date,
  mpc.day_num            AS day_,
  mpc.meal_time          AS meal,
  rc.recipe_name         AS recipe,
  mpc.notes,
  w.notes
FROM week_mp             AS w
  JOIN mp_contents       AS mpc  ON mpc.wmp_id = w.id
  LEFT JOIN recipe_cards AS rc ON mpc.recardo_id = rc.id
WHERE w.week_start_date = '2025-08-01'
ORDER BY mpc.day_num, mpc.meal_time;
