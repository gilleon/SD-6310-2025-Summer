

-- ===================================================================
-- Show each student with their courses and (if available) grade.
-- ===================================================================

SELECT
  s.id            AS student_id,
  s.f_name        AS student_first,
  s.m_name        AS student_middle,
  s.l_name        AS student_last,
  s.email         AS student_email,
  c.c_code        AS course_code,
  c.c_name        AS course_name,
  c.dept          AS department,
  e.grade         AS grade
FROM enrollment AS e
  JOIN students AS s
    ON e.student_id = s.id
  JOIN courses AS c
    ON e.course_id = c.id
ORDER BY
  s.l_name,
  c.c_code;
