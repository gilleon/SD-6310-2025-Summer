
-- Ingredients by recipe

SELECT
  il.id                         AS ingredient_id,
  il.recipe_component           AS component,
  d.step_num                    AS step_num,
  il.ingr_quantity              AS quantity,
  ut.unit_name                  AS unit,
  il.ingr_name                  AS item_name,
  il.prep_note                  AS prep_note

FROM ingredients                AS il
LEFT JOIN directions            AS d
  ON il.dir_id      = d.id
JOIN unit_types                 AS ut
  ON il.u_id        = ut.id
WHERE il.recardo_id = :rcid
ORDER BY
  d.step_num NULLS LAST,        -- first group by direction step 
  il.recipe_component,          -- within each step, sort by component name
  il.id;                        -- finally, by the ingredient’s own id
