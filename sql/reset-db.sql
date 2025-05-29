DROP TABLE IF EXISTS directors;
DROP TABLE IF EXISTS movies;

CREATE TABLE movies (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100),
    release_year INT,
    genre VARCHAR(50)
);

INSERT INTO movies (title, release_year, genre) VALUES
('Inception', 2010, 'Science Fiction'),
('The Godfather', 1972, 'Crime'),
('Pulp Fiction', 1994, 'Crime'),
('The Shawshank Redemption', 1994, 'Drama'),
('The Matrix', 1999, 'Science Fiction'),
('My AI Generated Movie', 2025, 'Who Knows?');

CREATE TABLE directors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    movie_id INT,
    FOREIGN KEY (movie_id) REFERENCES movies(id)
);

INSERT INTO directors (name, movie_id) VALUES
('Christopher Nolan', 1),
('Francis Ford Coppola', 2),
('Quentin Tarantino', 3),
('Frank Darabont', 4),
('Lilly Wachowski', 5),
('Lana Wachowski', 5);

INSERT INTO directors (name) VALUES
('Brayden Connole');