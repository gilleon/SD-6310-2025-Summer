SELECT
    movies.title AS movie_title,
    COUNT(actors.id) AS total_actors,
    COUNT(DISTINCT directors.name) AS total_directors

FROM movies
JOIN directors ON movies.id = directors.movie_id
JOIN actors ON movies.id = actors.movie_id

GROUP BY movies.id