DROP TABLE IF EXISTS actors;
DROP TABLE IF EXISTS directors;
DROP TABLE IF EXISTS movies;
DROP TABLE IF EXISTS units;
DROP TABLE IF EXISTS players;
DROP TABLE IF EXISTS boards;
DROP TABLE IF EXISTS games;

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
('My AI Generated Movie', 2025, 'Who Knows?'),
('Milo and Otis', 1986, 'Adventure');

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

CREATE TABLE actors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    movie_id INT,
    FOREIGN KEY (movie_id) REFERENCES movies(id)
);

INSERT INTO actors (name, movie_id) VALUES
('Leonardo DiCaprio', 1),
('Joseph Gordon-Levitt', 1),
('Ellen Page', 1),
('Marlon Brando', 2),
('Al Pacino', 2),
('James Caan', 2),
('John Travolta', 3),
('Tim Robbins', 4),
('Keanu Reeves', 5);

INSERT INTO actors (name) VALUES
('Brayden Connole');


CREATE TABLE games (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100)
);

INSERT INTO games (name) VALUES
('Alpha Game'),
('Beta Game'),
('Gamma Game'),
('Delta Game'),
('Epsilon Game');

CREATE TABLE players (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    game_id INT,
    FOREIGN KEY (game_id) REFERENCES games(id)
);

INSERT INTO players (name, game_id) VALUES
('Alice', 1),
('Bob', 1),
('Charlie', 3),
('David', 4),
('Eve', 4),
('Frank', 5);

CREATE TABLE boards (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    game_id INT,
    grid_size INT,
    FOREIGN KEY (game_id) REFERENCES games(id)
);

INSERT INTO boards (name, game_id, grid_size) VALUES
('Board Alpha', 1, 10),
('Board Beta', 2, 10),
('Board Gamma', 3, 10),
('Board Delta', 4, 25),
('Board Epsilon', 5, 10);

CREATE TABLE units (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    player_id INT,
    position_x INT,
    position_y INT,
    FOREIGN KEY (player_id) REFERENCES players(id)
);

INSERT INTO units (name, player_id, position_x, position_y) VALUES
('Elite Guards', 1, 0, 0),
('Veteran Soldiers', 1, 4, 6),
('Special Forces', 2, 4, 5),
('Rangers', 2, 1, 8),
('Hover Tank', 4, 3, 7);