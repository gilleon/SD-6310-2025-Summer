DROP TABLE IF EXISTS trivia_activities;

CREATE TABLE trivia_activities (
    id SERIAL PRIMARY KEY,
    question VARCHAR(500) NOT NULL,
    correct_answer VARCHAR(200) NOT NULL,
    incorrect_answers JSONB NOT NULL,
    category VARCHAR(100) NOT NULL,
    difficulty VARCHAR(20) DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    points INTEGER DEFAULT 10 CHECK (points > 0),
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO trivia_activities (question, correct_answer, incorrect_answers, category, difficulty, points)
VALUES 
    ('What is the capital of France?', 'Paris', '["London", "Berlin", "Madrid"]', 'Geography', 'easy', 5),
    ('Which planet is known as the Red Planet?', 'Mars', '["Venus", "Jupiter", "Saturn"]', 'Science', 'easy', 5),
    ('Who painted the Mona Lisa?', 'Leonardo da Vinci', '["Pablo Picasso", "Vincent van Gogh", "Michelangelo"]', 'Art', 'medium', 10),
    ('What is the largest mammal in the world?', 'Blue Whale', '["African Elephant", "Giraffe", "Hippopotamus"]', 'Nature', 'medium', 10),
    ('In which year did World War II end?', '1945', '["1944", "1946", "1943"]', 'History', 'medium', 10),
    ('What is the chemical symbol for gold?', 'Au', '["Go", "Gd", "Ag"]', 'Science', 'hard', 15),
    ('Which programming language was created by Brendan Eich?', 'JavaScript', '["Java", "Python", "C++"]', 'Technology', 'medium', 10),
    ('What is the smallest country in the world?', 'Vatican City', '["Monaco", "Nauru", "San Marino"]', 'Geography', 'hard', 15);