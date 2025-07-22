-- Seed Data for Testing
-- Insert basic data to verify tables work correctly

-- Insert sample movies
INSERT INTO movies (title, release_year, genre) VALUES 
('Inception', 2010, 'Science Fiction'),
('The Godfather', 1972, 'Crime'),
('Pulp Fiction', 1994, 'Crime'),
('The Shawshank Redemption', 1994, 'Drama'),
('The Dark Knight', 2008, 'Action');

-- Insert sample directors
INSERT INTO directors (director_name, birth_year, nationality) VALUES
('Christopher Nolan', 1970, 'British-American'),
('Francis Ford Coppola', 1939, 'American'),
('Quentin Tarantino', 1963, 'American'),
('Frank Darabont', 1959, 'American');

-- Insert sample actors
INSERT INTO actors (actor_name, birth_year, nationality) VALUES
('Leonardo DiCaprio', 1974, 'American'),
('Marlon Brando', 1924, 'American'),
('John Travolta', 1954, 'American'),
('Morgan Freeman', 1937, 'American'),
('Christian Bale', 1974, 'British');

-- Insert sample users
INSERT INTO users (user_name, email, role) VALUES
('Alice Johnson', 'alice@example.com', 'admin'),
('Bob Smith', 'bob@example.com', 'user'),
('Carol Davis', 'carol@example.com', 'manager'),
('David Wilson', 'david@example.com', 'user');

-- Insert sample tasks
INSERT INTO tasks (title, description, task_status, priority, assigned_to, created_by, due_date) VALUES
('Setup Database', 'Create all necessary database tables', 'completed', 'high', 1, 1, '2025-07-20'),
('Fix API Endpoints', 'Resolve column naming issues', 'in-progress', 'high', 2, 1, '2025-07-25'),
('Write Tests', 'Create comprehensive test suite', 'pending', 'medium', 3, 1, '2025-07-30'),
('Documentation', 'Update API documentation', 'pending', 'low', 4, 2, '2025-08-05'),
('Code Review', 'Review pull requests', 'pending', 'medium', 1, 2, '2025-07-28');

-- Insert sample readers
INSERT INTO readers (name, email) VALUES
('Emma Watson', 'emma@bookclub.com'),
('John Green', 'john@readers.com'),
('Sarah Connor', 'sarah@library.org');

-- Insert sample books
INSERT INTO books (title, author, isbn, published_year, genre) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', '9780743273565', 1925, 'Fiction'),
('To Kill a Mockingbird', 'Harper Lee', '9780060935467', 1960, 'Fiction'),
('1984', 'George Orwell', '9780451524935', 1949, 'Dystopian'),
('Pride and Prejudice', 'Jane Austen', '9780141439518', 1813, 'Romance'),
('The Catcher in the Rye', 'J.D. Salinger', '9780316769174', 1951, 'Fiction');

-- Insert sample pets
INSERT INTO pets (name, species, breed, age, owner_name) VALUES
('Buddy', 'Dog', 'Golden Retriever', 3, 'Alice Johnson'),
('Whiskers', 'Cat', 'Siamese', 5, 'Bob Smith'),
('Charlie', 'Dog', 'Beagle', 2, 'Carol Davis'),
('Luna', 'Cat', 'Persian', 4, 'David Wilson'),
('Max', 'Dog', 'German Shepherd', 6, 'Alice Johnson');

-- Insert sample vets
INSERT INTO vets (name, specialty, phone, email) VALUES
('Dr. Sarah Miller', 'Small Animals', '555-0101', 'sarah.miller@vetclinic.com'),
('Dr. Michael Brown', 'Large Animals', '555-0102', 'michael.brown@vetclinic.com'),
('Dr. Jennifer Lee', 'Emergency Care', '555-0103', 'jennifer.lee@vetclinic.com'),
('Dr. Robert Taylor', 'Surgery', '555-0104', 'robert.taylor@vetclinic.com');

-- Insert sample climbers
INSERT INTO climbers (climber_name, email, experience_level, home_crag) VALUES
('Alex Honnold', 'alex@climbing.com', 'advanced', 'Yosemite'),
('Lynn Hill', 'lynn@climbing.com', 'advanced', 'Joshua Tree'),
('Chris Sharma', 'chris@climbing.com', 'advanced', 'Red Rocks'),
('Ashima Shiraishi', 'ashima@climbing.com', 'advanced', 'Central Park'),
('Tommy Caldwell', 'tommy@climbing.com', 'advanced', 'Estes Park');

-- Insert sample climbing routes
INSERT INTO climbing_routes (route_name, location, grade, route_type, length_feet) VALUES
('El Capitan', 'Yosemite', '5.14a', 'traditional', 3000),
('The Nose', 'Yosemite', '5.14a', 'traditional', 2900),
('Midnight Lightning', 'Yosemite', 'V8', 'boulder', 15),
('Dreamcatcher', 'Squamish', '5.14d', 'sport', 150),
('La Dura Dura', 'Spain', '5.15c', 'sport', 120);

-- Insert sample people for holiday app
INSERT INTO people (name, relationship, age, interests, budget_range) VALUES
('Mom', 'Mother', 55, 'Gardening, Reading, Cooking', '$50-100'),
('Dad', 'Father', 58, 'Golf, History, Technology', '$75-150'),
('Sister', 'Sibling', 28, 'Fashion, Travel, Yoga', '$25-75'),
('Brother', 'Sibling', 32, 'Gaming, Sports, Movies', '$30-80'),
('Grandma', 'Grandmother', 78, 'Knitting, Baking, Family Photos', '$20-50');

-- Insert sample events
INSERT INTO events (event_name, event_date, event_type, location) VALUES
('Christmas', '2025-12-25', 'Holiday', 'Home'),
('Birthday Party', '2025-08-15', 'Birthday', 'Restaurant'),
('Anniversary', '2025-09-10', 'Anniversary', 'Home'),
('Graduation', '2025-06-15', 'Celebration', 'University'),
('Thanksgiving', '2025-11-28', 'Holiday', 'Home');

-- Insert sample trivia questions
INSERT INTO trivia_activities (question, correct_answer, wrong_answer_1, wrong_answer_2, wrong_answer_3, category, difficulty) VALUES
('What is the capital of France?', 'Paris', 'London', 'Berlin', 'Madrid', 'Geography', 'easy'),
('Who painted the Mona Lisa?', 'Leonardo da Vinci', 'Pablo Picasso', 'Vincent van Gogh', 'Michelangelo', 'Art', 'easy'),
('What is the largest planet in our solar system?', 'Jupiter', 'Saturn', 'Neptune', 'Earth', 'Science', 'easy'),
('In what year did World War II end?', '1945', '1944', '1946', '1943', 'History', 'medium'),
('What is the chemical symbol for gold?', 'Au', 'Ag', 'Fe', 'Cu', 'Science', 'medium');

COMMIT;
