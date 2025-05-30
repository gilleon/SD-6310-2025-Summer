DROP TABLE IF EXISTS directors;
DROP TABLE IF EXISTS movies;
DROP TABLE IF EXISTS studios;

CREATE TABLE studios (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    location VARCHAR(100)
);

INSERT INTO studios (name, location) VALUES
('Warner Bros.', 'Burbank, California'),
('Paramount Pictures', 'Hollywood, California'),
('Miramax Films', 'New York City, New York'),
('Columbia Pictures', 'Culver City, California'),
('20th Century Fox', 'Century City, California'),
('My AI Generated Studio', 'Virtual Reality');

CREATE TABLE movies (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100),
    release_year INT,
    genre VARCHAR(50),
    studio_id INT,
    FOREIGN KEY (studio_id) REFERENCES studios(id)
);

INSERT INTO movies (title, release_year, genre, studio_id) VALUES
('Inception', 2010, 'Science Fiction', 1),
('The Godfather', 1972, 'Crime', 2),
('Pulp Fiction', 1994, 'Crime', 3),
('The Shawshank Redemption', 1994, 'Drama', 4),
('The Matrix', 1999, 'Science Fiction', 5),
('My AI Generated Movie', 2023, 'Virtual Reality', 6);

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