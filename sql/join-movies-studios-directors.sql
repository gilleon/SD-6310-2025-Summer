SELECT
  m.title AS movie_title,
  m.release_year,
  m.genre,
  s.name AS studio_name,
  s.location AS studio_location,
  d.name AS director_name
FROM movies m
INNER JOIN studios s ON m.studio_id = s.id
LEFT JOIN directors d ON m.id = d.movie_id
ORDER BY m.release_year DESC;