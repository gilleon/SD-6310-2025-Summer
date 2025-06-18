
-- List all groceries:

SELECT
  gl.id                     AS grocery_id,
  pic.pic_address           AS image_url,
  gl.g_name                 AS item,
  gl.g_quantity             AS amount,
  ut.unit_name              AS unit,
  gc.cat_name               AS aisle,
  rc.recipe_name            AS recipe

FROM grocery_list           AS gl
JOIN pics                   AS pic
  ON gl.p_id       = pic.id
JOIN unit_types             AS ut
  ON gl.u_id       = ut.id
JOIN grocery_categories     AS gc
  ON gl.gcat_id    = gc.id
LEFT JOIN recipe_cards      AS rc
  ON gl.recardo_id = rc.id
ORDER BY gc.cat_name, gl.g_name;
