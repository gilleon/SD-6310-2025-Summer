
-- Recipe catalog 

SELECT
  rc.id                          AS recipe_card_id,
  rcat.recat_name                AS category,
  pic.pic_address                AS image_url,
  rc.recipe_name                 AS recipe
FROM recipe_cards rc
JOIN recipe_categories rcat
  ON rc.recat_id   = rcat.id
JOIN pics pic
  ON rc.p_id       = pic.id
ORDER BY rcat.recat_name, rc.recipe_name;