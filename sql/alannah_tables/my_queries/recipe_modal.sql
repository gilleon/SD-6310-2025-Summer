
-- Recipe card modal details 

SELECT
  rm.id                         AS modal_id,
  rc.id                         AS recipe_card_id,
  rcat.recat_name               AS category,
  pic.pic_address               AS image_url,
  rc.recipe_name                AS recipe_name,
  rm.recipe_highlight_1         AS highlight_1,
  rm.recipe_highlight_2         AS highlight_2,
  rm.recipe_highlight_3         AS highlight_3,
  nf.nu_calories                AS calories,
  nf.nu_carbs                   AS carbs,
  nf.nu_fats                    AS fats,
  nf.nu_proteins                AS proteins

FROM recipe_modal               AS rm
JOIN recipe_cards               AS rc
  ON rm.recardo_id   = rc.id
JOIN recipe_categories          AS rcat
  ON rc.recat_id     = rcat.id
JOIN pics                       AS pic
  ON rc.p_id         = pic.id
LEFT JOIN nutrition_facts       AS nf
  ON rm.nufa_id      = nf.id;
WHERE rc.id = :rcid
LIMIT 1;