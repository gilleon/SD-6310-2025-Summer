
-- Directions by recipe

SELECT
  d.step_num,
  d.instruction
FROM directions d
-- WHERE d.recardo_id = :rcid
ORDER BY d.step_num;
