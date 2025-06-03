

DROP TABLE IF EXISTS actors;
DROP TABLE IF EXISTS directors;
DROP TABLE IF EXISTS movies;
DROP TABLE IF EXISTS units;
DROP TABLE IF EXISTS players;
DROP TABLE IF EXISTS boards;
DROP TABLE IF EXISTS games;

CREATE TABLE movies (
    id              SERIAL          PRIMARY KEY,
    title           VARCHAR(100),
    release_year    INT, 
    genre           VARCHAR(50)
);


INSERT INTO movies (title, release_year, genre)
VALUES ('Inception', 2010, 'Science Fiction'),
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
    FOREIGN KEY (movie_id) 
        REFERENCES movies(id)
);


INSERT INTO directors (name, movie_id)
VALUES ('Christopher Nolan', 1),
       ('Francis Ford Coppola', 2),
       ('Quentin Tarantino', 3),
       ('Frank Darabont', 4),
       ('Lilly Wachowski', 5),
       ('Lana Wachowski', 5);


INSERT INTO directors (name)
VALUES ('Brayden Connole');


CREATE TABLE actors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    movie_id INT,
    FOREIGN KEY (movie_id) 
        REFERENCES movies(id)
);


INSERT INTO actors (name, movie_id)
VALUES ('Leonardo DiCaprio', 1),
       ('Joseph Gordon-Levitt', 1),
       ('Ellen Page', 1),
       ('Marlon Brando', 2),
       ('Al Pacino', 2),
       ('James Caan', 2),
       ('John Travolta', 3),
       ('Tim Robbins', 4),
       ('Keanu Reeves', 5);


INSERT INTO actors (name)
VALUES ('Brayden Connole');


DROP TABLE IF EXISTS gearBookings;
DROP TABLE IF EXISTS gear;
DROP TABLE IF EXISTS gearUsers;


CREATE TABLE gearUsers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL
);


CREATE TABLE gear (
    id SERIAL PRIMARY KEY,
    owner_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    price_per_day NUMERIC(8, 2) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state CHAR(2) NOT NULL,
    zip VARCHAR(10) NOT NULL,
    FOREIGN KEY (owner_id) REFERENCES gearUsers(id)
);


CREATE TABLE gearBookings (
    id SERIAL PRIMARY KEY,
    gear_id INT NOT NULL,
    renter_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('pending', 'confirmed', 'cancelled')),
    FOREIGN KEY (gear_id) REFERENCES gear(id),
    FOREIGN KEY (renter_id) REFERENCES gearUsers(id),
    CHECK (end_date >= start_date)
);



INSERT INTO gearUsers (name, email)
VALUES ('Alice Johnson', 'alice@example.com'),
       ('Bob Smith', 'bob@example.com'),
       ('Carol Lee', 'carol@example.com'),
       ('David Park', 'david@example.com'),
       ('Eva Brown', 'eva@example.com');


INSERT INTO gear (owner_id, title, description, price_per_day, city, state, zip)
VALUES (1, 'Mountain Bike', 'A durable mountain bike perfect for trails.', 25.00, 'Denver', 'CO', '80202'),
       (2, 'Kayak', 'Single-person kayak for river adventures.', 40.00, 'Portland', 'OR', '97205'),
       (3, 'Camping Tent', '4-person tent with waterproof material.', 30.00, 'Boulder', 'CO', '80301'),
       (1, 'Snowboard', 'All-mountain snowboard, size M.', 35.00, 'Denver', 'CO', '80202'),
       (4, 'GoPro Camera', 'Waterproof action camera.', 20.00, 'Austin', 'TX', '78701'),
       (2, 'Road Bike', 'Lightweight road bike for speed enthusiasts.', 30.00, 'Portland', 'OR', '97205'),
       (3, 'Climbing Harness', 'Comfortable and secure climbing harness.', 15.00, 'Boulder', 'CO', '80301'),
       (4, 'Sleeping Bag', 'Warm sleeping bag rated to 20°F.', 18.00, 'Austin', 'TX', '78701'),
       (5, 'Fishing Rod', 'Medium action fishing rod for lakes and rivers.', 22.00, 'Seattle', 'WA', '98101'),
       (1, 'Surfboard', '6 ft surfboard, great for beginners.', 28.00, 'San Diego', 'CA', '92101'),
       (2, 'Stand-Up Paddleboard', 'Stable SUP for lakes and calm rivers.', 35.00, 'Portland', 'OR', '97205'),
       (3, 'Snowshoes', 'Set of snowshoes for winter hiking.', 25.00, 'Boulder', 'CO', '80301'),
       (4, 'Bike Helmet', 'Lightweight helmet with adjustable straps.', 10.00, 'Austin', 'TX', '78701'),
       (5, 'Portable Grill', 'Compact grill perfect for camping.', 27.00, 'Seattle', 'WA', '98101'),
       (1, 'Trekking Poles', 'Adjustable trekking poles for hiking.', 12.00, 'Denver', 'CO', '80202'),
       (2, 'Kayak Paddle', 'Lightweight carbon fiber paddle.', 10.00, 'Portland', 'OR', '97205'),
       (3, 'Backpack', 'Water-resistant hiking backpack, 40L.', 20.00, 'Boulder', 'CO', '80301'),
       (4, 'Camping Stove', 'Portable stove for cooking outdoors.', 22.00, 'Austin', 'TX', '78701'),
       (5, 'Wet Suit', '3mm wetsuit for water sports.', 30.00, 'Seattle', 'WA', '98101'),
       (1, 'Portable Solar Charger', 'Charge devices on the go.', 15.00, 'Denver', 'CO', '80202');


INSERT INTO gearBookings (gear_id, renter_id, start_date, end_date, status)
VALUES (1, 3, '2025-06-01', '2025-06-05', 'confirmed'),
(2, 5, '2025-06-10', '2025-06-12', 'pending'),
(3, 4, '2025-07-01', '2025-07-07', 'confirmed'),
(4, 2, '2025-06-15', '2025-06-20', 'cancelled'),
(5, 1, '2025-06-18', '2025-06-19', 'confirmed'),
(6, 3, '2025-06-21', '2025-06-22', 'confirmed'),
(7, 3, '2025-06-23', '2025-06-24', 'pending'),
(8, 5, '2025-07-03', '2025-07-05', 'confirmed'),
(9, 2, '2025-06-30', '2025-07-02', 'confirmed'),
(10, 4, '2025-06-10', '2025-06-13', 'confirmed'),
(11, 1, '2025-07-01', '2025-07-03', 'confirmed'),
(12, 2, '2025-07-04', '2025-07-06', 'cancelled'),
(13, 5, '2025-07-07', '2025-07-08', 'confirmed'),
(14, 1, '2025-06-25', '2025-06-26', 'confirmed'),
(15, 4, '2025-06-15', '2025-06-17', 'confirmed'),
(16, 3, '2025-07-10', '2025-07-12', 'pending'),
(17, 5, '2025-07-14', '2025-07-15', 'confirmed'),
(18, 2, '2025-07-16', '2025-07-18', 'confirmed'),
(19, 1, '2025-07-20', '2025-07-22', 'confirmed'),
(20, 3, '2025-07-23', '2025-07-25', 'confirmed');

-- Drop tables if they exist
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS books;
DROP TABLE IF EXISTS readers;

-- Create readers table
CREATE TABLE readers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL
);

-- Create books table
CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    author VARCHAR(100) NOT NULL,
    published_year INT NOT NULL,
    genre VARCHAR(50) NOT NULL
);


-- Create reviews table
CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    book_id INT NOT NULL,
    reader_id INT NOT NULL,
    review_date DATE NOT NULL DEFAULT CURRENT_DATE,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    FOREIGN KEY (book_id) REFERENCES books(id),
    FOREIGN KEY (reader_id) REFERENCES readers(id)
);

-- Insert sample data into readers table
INSERT INTO readers (name, email) VALUES
('alice', 'alice@example.com'),
('bob', 'bob@example.com'),
('carla', 'carla@example.com'),
('dave', 'dave@example.com'),
('ellen', 'ellen@example.com');

-- Insert sample data into books table
INSERT INTO books (title, author, published_year, genre) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', 1925, 'Fiction'),
('To Kill a Mockingbird', 'Harper Lee', 1960, 'Fiction'),
('1984', 'George Orwell', 1949, 'Dystopian'),
('Pride and Prejudice', 'Jane Austen', 1813, 'Romance'),
('The Catcher in the Rye', 'J.D. Salinger', 1951, 'Fiction');

-- Insert sample data into reviews table
INSERT INTO reviews (book_id, reader_id, review_date, rating, comment) VALUES
(1, 1, '2025-01-01', 5, 'A timeless classic!'),
(2, 2, '2025-01-02', 4, 'A powerful story about justice.'),
(3, 3, '2025-01-03', 5, 'A chilling depiction of a dystopian future.'),
(4, 4, '2025-01-04', 4, 'A beautiful love story.'),
(5, 5, '2025-01-05', 3, 'Interesting but not my favorite.');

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

DROP TABLE IF EXISTS appointments; 
DROP TABLE IF EXISTS pets; 
DROP TABLE IF EXISTS vets; 

CREATE TABLE pets (
    id SERIAL PRIMARY KEY,
    pet_name VARCHAR(100) NOT NULL,
    pet_date_of_birth DATE,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vets (
    id SERIAL PRIMARY KEY,
    vet_name VARCHAR(100),
    vet_phone VARCHAR(20),
    vet_email VARCHAR(100) UNIQUE,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE appointments (
    id SERIAL PRIMARY KEY,
    appointment_pet_id INT NOT NULL,
    appointment_vet_id INT,
    appointment_date TIMESTAMP NOT NULL,
    appointment_description VARCHAR(255) NOT NULL,
    appointment_details TEXT,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (appointment_pet_id) REFERENCES pets(id),
    FOREIGN KEY (appointment_vet_id) REFERENCES vets(id)
);

INSERT INTO pets (pet_name, pet_date_of_birth) 
VALUES
    ('Buddy', '2018-06-15'),
    ('Luna', '2020-01-10'),
    ('Charlie', '2017-09-22'),
    ('Bella', '2019-03-05'),
    ('Max', '2016-11-30'),
    ('Lucy', '2021-07-12'),
    ('Rocky', '2015-05-28'),
    ('Daisy', '2018-12-03');

INSERT INTO vets (vet_name, vet_phone, vet_email) 
VALUES
    ('Dr. Sarah Thompson', '555-123-4567', 'sarah.thompson@vetclinic.com'),
    ('Dr. James Wilson', '555-987-6543', 'james.wilson@vetclinic.com'),
    ('Dr. Emily Chen', '555-321-7890', 'emily.chen@vetclinic.com'),
    ('Dr. Michael Brown', '555-654-3210', 'michael.brown@vetclinic.com'),
    ('Dr. Anna Patel', '555-000-1122', 'anna.patel@vetclinic.com'),
    ('Dr. John Davis', '555-333-4455', 'john.davis@vetclinic.com'),
    ('Dr. Rachel Lee', '555-444-5566', 'rachel.lee@vetclinic.com'),
    ('Dr. Kevin Garcia', '555-222-3344', 'kevin.garcia@vetclinic.com');

INSERT INTO appointments (appointment_pet_id, appointment_vet_id, appointment_date, appointment_description, appointment_details) 
VALUES
    (1, 1, '2025-05-10 10:00:00', 'Annual check-up', 'Routine exam and vaccinations.'),
    (2, 2, '2025-05-12 14:30:00', 'Dental cleaning', 'Cleaned teeth and checked for decay.'),
    (3, 3, '2025-05-15 09:00:00', 'Skin allergy', 'Diagnosed and prescribed medication.'),
    (4, 4, '2025-05-18 16:00:00', 'Limping on front leg', null),
    (5, 5, '2025-05-20 11:15:00', 'Ear infection', null),
    (6, 6, '2025-05-22 13:00:00', 'Vaccination', null),
    (7, null, '2025-05-25 15:45:00', 'Vomiting', null),
    (8, null, '2025-05-28 08:30:00', 'Follow-up check', null);

DROP TABLE IF EXISTS property_inquiries;
DROP TABLE IF EXISTS properties;
DROP TABLE IF EXISTS leads;

CREATE TABLE leads (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20),
    lead_source VARCHAR(50) NOT NULL,
    lead_status VARCHAR(20) NOT NULL DEFAULT 'new',
    budget_min DECIMAL(12,2),
    budget_max DECIMAL(12,2),
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_contact_date TIMESTAMP
);

CREATE TABLE properties (
    id SERIAL PRIMARY KEY,
    address VARCHAR(200) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state CHAR(2) NOT NULL,
    zip_code VARCHAR(10) NOT NULL,
    property_type VARCHAR(50) NOT NULL,
    bedrooms INT,
    bathrooms DECIMAL(3,1),
    square_feet INT,
    listing_price DECIMAL(12,2) NOT NULL,
    listing_status VARCHAR(20) NOT NULL DEFAULT 'active',
    listing_date DATE NOT NULL,
    description TEXT
);

CREATE TABLE property_inquiries (
    id SERIAL PRIMARY KEY,
    lead_id INT NOT NULL,
    property_id INT NOT NULL,
    inquiry_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    inquiry_type VARCHAR(50) NOT NULL,
    message TEXT,
    follow_up_needed BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (lead_id) REFERENCES leads(id),
    FOREIGN KEY (property_id) REFERENCES properties(id)
);

INSERT INTO leads (first_name, last_name, email, phone, lead_source, lead_status, budget_min, budget_max, last_contact_date) VALUES
('Jennifer', 'Martinez', 'jennifer.martinez@email.com', '555-101-2001', 'website', 'qualified', 300000.00, 450000.00, '2025-05-28'),
('Michael', 'Thompson', 'mike.thompson@email.com', '555-102-2002', 'referral', 'contacted', 500000.00, 750000.00, '2025-05-27'),
('Sarah', 'Kim', 'sarah.kim@email.com', '555-103-2003', 'social_media', 'new', 200000.00, 350000.00, NULL),
('David', 'Rodriguez', 'david.rodriguez@email.com', '555-104-2004', 'website', 'converted', 400000.00, 600000.00, '2025-05-25'),
('Lisa', 'Chen', 'lisa.chen@email.com', '555-105-2005', 'cold_call', 'lost', 250000.00, 400000.00, '2025-05-20'),
('Robert', 'Johnson', 'robert.johnson@email.com', '555-106-2006', 'website', 'qualified', 350000.00, 500000.00, '2025-05-26'),
('Amanda', 'Wilson', 'amanda.wilson@email.com', '555-107-2007', 'referral', 'contacted', 600000.00, 900000.00, '2025-05-29');

INSERT INTO properties (address, city, state, zip_code, property_type, bedrooms, bathrooms, square_feet, listing_price, listing_status, listing_date, description) VALUES
('123 Red Canyon Drive', 'St. George', 'UT', '84770', 'single_family', 3, 2.0, 1850, 425000.00, 'active', '2025-05-01', 'Beautiful family home with red rock views'),
('456 Desert Bloom Circle', 'St. George', 'UT', '84790', 'townhouse', 2, 1.5, 1200, 310000.00, 'active', '2025-05-05', 'Modern townhouse near Dixie State University'),
('789 Zion Park Boulevard', 'St. George', 'UT', '84770', 'condo', 2, 2.0, 1100, 275000.00, 'pending', '2025-04-20', 'Luxury condo with mountain views'),
('321 Pioneer Parkway', 'St. George', 'UT', '84790', 'single_family', 4, 3.0, 2400, 550000.00, 'active', '2025-05-10', 'Spacious family home with desert landscaping'),
('654 Sunset Ridge Lane', 'St. George', 'UT', '84770', 'single_family', 3, 2.5, 1950, 475000.00, 'sold', '2025-04-15', 'Recently renovated home with pool'),
('987 Sand Hollow Way', 'St. George', 'UT', '84790', 'condo', 1, 1.0, 750, 185000.00, 'active', '2025-05-12', 'Perfect starter home near recreation'),
('147 Snow Canyon Vista', 'St. George', 'UT', '84770', 'single_family', 5, 4.0, 3200, 825000.00, 'active', '2025-05-08', 'Luxury home with Snow Canyon access');

INSERT INTO property_inquiries (lead_id, property_id, inquiry_date, inquiry_type, message, follow_up_needed) VALUES
(1, 1, '2025-05-28 10:30:00', 'viewing_request', 'Would like to schedule a showing this weekend', TRUE),
(1, 2, '2025-05-27 14:15:00', 'info_request', 'Interested in HOA fees and amenities', TRUE),
(2, 4, '2025-05-26 09:45:00', 'viewing_request', 'Available for showing next week', TRUE),
(2, 7, '2025-05-25 16:20:00', 'info_request', 'Questions about the neighborhood schools', TRUE),
(3, 2, '2025-05-29 11:00:00', 'info_request', 'First-time buyer, need more details', TRUE),
(3, 6, '2025-05-29 11:30:00', 'viewing_request', 'Can we see this property today?', TRUE),
(4, 5, '2025-05-20 13:45:00', 'offer_intent', 'Ready to make an offer', FALSE),
(6, 1, '2025-05-26 15:30:00', 'viewing_request', 'Bringing family to view on Saturday', TRUE),
(6, 3, '2025-05-24 12:00:00', 'info_request', 'Interested in condo amenities', TRUE),
(7, 7, '2025-05-29 17:00:00', 'viewing_request', 'Looking for luxury properties', TRUE);


DROP TABLE IF EXISTS leases;
DROP TABLE IF EXISTS bikes;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS brands;

CREATE TABLE brands (
    brand_id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL
);

CREATE TABLE customers (
    customer_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE bikes (
    bike_id SERIAL PRIMARY KEY,
    model VARCHAR(100) NOT NULL,
    brand_id INT REFERENCES brands(brand_id),
    price_per_day DECIMAL(6, 2) NOT NULL
);

CREATE TABLE leases (
    lease_id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES customers(customer_id),
    bike_id INT REFERENCES bikes(bike_id),
    lease_start DATE NOT NULL,
    lease_end DATE
);

-- Sample data

INSERT INTO brands (name) VALUES
('Trek'), ('Specialized'), ('Cannondale'), ('Giant'), ('Santa Cruz');

INSERT INTO customers (name, email) VALUES
('Alice Johnson', 'alice@example.com'),
('Bob Smith', 'bob@example.com'),
('Carlos Gomez', 'carlos@example.com'),
('Diana Lee', 'diana@example.com'),
('Ethan Wright', 'ethan@example.com');

INSERT INTO bikes (model, brand_id, price_per_day) VALUES
('Domane AL 2', 1, 25.00),
('Rockhopper Elite', 2, 30.00),
('Quick CX 3', 3, 22.50),
('Escape 3', 4, 20.00),
('Hightower', 5, 35.00);

INSERT INTO leases (customer_id, bike_id, lease_start, lease_end) VALUES
(1, 1, '2025-05-01', '2025-05-07'),
(2, 2, '2025-05-03', '2025-05-05'),
(3, 3, '2025-05-10', NULL),
(4, 4, '2025-05-08', '2025-05-12'),
(5, 5, '2025-05-09', '2025-05-10'),
(1, 2, '2025-05-15', NULL);

--ADS/USERS/BOOKING TABLES TOPHER
DROP TABLE IF EXISTS ad_bookings;
DROP TABLE IF EXISTS ad_listings;
DROP TABLE IF EXISTS ad_users;

CREATE TABLE ad_users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('business', 'customer')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ad_listings (
    id SERIAL PRIMARY KEY,
    business_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    service TEXT,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL,
    discount NUMERIC(10, 2),
    category VARCHAR(100),
    city VARCHAR(100) NOT NULL,
    state CHAR(2) NOT NULL,
    zip VARCHAR(10),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES ad_users(id)
);

CREATE TABLE ad_bookings (
    id SERIAL PRIMARY KEY,
    listing_id INT NOT NULL,
    customer_id INT NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('pending', 'confirmed', 'declined', 'cancelled')),
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (listing_id) REFERENCES ad_listings(id),
    FOREIGN KEY (customer_id) REFERENCES ad_users(id)
);

INSERT INTO ad_users (name, email, role) VALUES
('Annas business', 'anna@services.com', 'business'),
('Ben Customer', 'ben@client.com', 'customer'),
('Clara business', 'clara@biz.com', 'business'),
('Daniel Customer', 'daniel@client.com', 'customer'),
('Ella Business', 'ella@services.com', 'business'),
('Frank Customer', 'frank@client.com', 'customer'),
('Grace Business', 'grace@biz.com', 'business'),
('Hannah Customer', 'hannah@client.com', 'customer');

INSERT INTO ad_listings (business_id, title, service, description, price, discount, category, city, state, zip) VALUES
(1, 'House Cleaning', 'House Cleaning', 'Thorough home cleaning', 120.00, 20.00, 'Cleaning', 'Austin', 'TX', '78701'),
(3, 'Dog Walking', 'Dog Walking', '30-minute dog walk', 25.00, 10, 'Pet Services', 'Seattle', 'WA', '98101'),
(1, 'Car Detailing', 'Car Wash', 'Full interior and exterior car detailing', 150.00, 30.00, 'Automotive', 'Los Angeles', 'CA', '90001'),
(2, 'Personal Training', 'Fitness Coaching', 'One-on-one personal training session', 70.00, 15.00, 'Fitness', 'New York', 'NY', '10001'),
(4, 'Graphic Design', 'Design Services', 'Custom logo and branding design', 500.00, 100.00, 'Design', 'Chicago', 'IL', '60601'),
(6, 'Home Repair', 'Handyman Services', 'General home repairs and maintenance', 90.00, 20.00, 'Home Improvement', 'Miami', 'FL', '33101'),
(5, 'Window Washing', 'Window Cleaning', 'Crystal-clear windows', 80.00, 15.00, 'Cleaning', 'Denver', 'CO', '80202'),
(7, 'Lawn Mowing', 'Lawn Care', 'Front and backyard mowing', 60.00, 5.00, 'Landscaping', 'Phoenix', 'AZ', '85001');

INSERT INTO ad_bookings (listing_id, customer_id, appointment_date, appointment_time, status, message) VALUES
(1, 2, '2025-06-10', '10:00', 'pending', 'Please arrive at 10 sharp.'),
(2, 4, '2025-06-11', '14:30', 'confirmed', 'Bring a leash.'),
(1, 5, '2025-06-12', '08:00', 'cancelled', 'I need to reschedule.'),
(2, 6, '2025-06-13', '16:00', 'pending', 'Can you confirm the time?'),
(3, 7, '2025-06-14', '11:30', 'confirmed', 'Looking forward to it!'),
(2, 3, '2025-06-16', '13:00', 'confirmed', 'See you then!'),
(3, 6, '2025-06-12', '09:00', 'confirmed', 'Please bring your own supplies.'),
(4, 8, '2025-06-13', '11:00', 'confirmed', 'Ring the doorbell when you arrive.'),
(3, 4, '2025-06-14', '15:30', 'pending', 'Can you come earlier?');


-- Climbing Logs, Routes, and Climbers Tables
DROP TABLE IF EXISTS climbing_logs;
DROP TABLE IF EXISTS climbing_routes;
DROP TABLE IF EXISTS climbers;

CREATE TABLE climbers (
    id SERIAL PRIMARY KEY,
    climber_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    experience_level VARCHAR(20) NOT NULL CHECK (experience_level IN ('beginner', 'intermediate', 'advanced')),
    home_crag VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE climbing_routes (
    id SERIAL PRIMARY KEY,
    route_name VARCHAR(150) NOT NULL,
    grade VARCHAR(10) NOT NULL,
    route_type VARCHAR(20) NOT NULL CHECK (route_type IN ('sport', 'trad', 'boulder', 'toprope')),
    location VARCHAR(100) NOT NULL,
    length_feet INT,
    description TEXT,
    first_ascent_year INT,
    rating DECIMAL(2,1) CHECK (rating >= 1.0 AND rating <= 5.0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE climbing_logs (
    id SERIAL PRIMARY KEY,
    route_id INT NOT NULL,
    climber_id INT NOT NULL,
    attempt_date DATE NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    notes TEXT,
    FOREIGN KEY (route_id) REFERENCES climbing_routes(id),
    FOREIGN KEY (climber_id) REFERENCES climbers(id)
);

INSERT INTO climbers (climber_name, email, experience_level, home_crag) VALUES
('Alex Thompson', 'alex.thompson@email.com', 'advanced', 'Smith Rock'),
('Sarah Chen', 'sarah.chen@email.com', 'intermediate', 'Joshua Tree'),
('Mike Rodriguez', 'mike.rodriguez@email.com', 'beginner', 'Red Rock Canyon'),
('Emma Wilson', 'emma.wilson@email.com', 'advanced', 'Yosemite'),
('Jake Miller', 'jake.miller@email.com', 'intermediate', 'Zion National Park');

INSERT INTO climbing_routes (route_name, grade, route_type, location, length_feet, description, first_ascent_year, rating) VALUES
('Crimson Crux', '5.9', 'sport', 'Red Rock Canyon', 80, 'Technical face climb with great exposure', 1985, 4.2),
('Boulder Beast', 'V4', 'boulder', 'Joshua Tree', NULL, 'Powerful overhang problem on perfect rock', 1992, 4.8),
('Crack Master', '5.10c', 'trad', 'Zion National Park', 120, 'Classic hand crack up a vertical wall', 1978, 4.5),
('Easy Does It', '5.6', 'toprope', 'Local Crag', 60, 'Perfect beginner route with good holds', 1995, 3.9),
('Overhang Challenge', '5.11a', 'sport', 'Smith Rock', 100, 'Steep overhang requiring strong fingers', 1988, 4.7);

INSERT INTO climbing_logs (route_id, climber_id, attempt_date, completed, notes) VALUES
(1, 1, '2025-05-15', TRUE, 'Great route! Clean send on second attempt.'),
(1, 3, '2025-05-20', FALSE, 'Struggled with the crux move, will try again.'),
(2, 2, '2025-05-18', TRUE, 'Powerful problem but the holds are amazing.'),
(3, 1, '2025-05-22', TRUE, 'Classic crack climb, perfect technique practice.'),
(3, 4, '2025-05-25', FALSE, 'Need to work on crack technique more.'),
(4, 3, '2025-05-12', TRUE, 'Perfect first outdoor climb!'),
(5, 2, '2025-05-28', FALSE, 'Too pumped on the overhang, almost had it.'),
(5, 4, '2025-05-30', TRUE, 'Finally sent it after three attempts!'),
(2, 5, '2025-06-01', TRUE, 'Took a few tries but got the beta figured out.'),
(1, 5, '2025-06-02', FALSE, 'Weather was too hot, will return in the morning.');


-- ===================================================================
-- Course Enrollment
-- ===================================================================

-- (1) Drop Tables: reverse dependency order
DROP TABLE IF EXISTS enrollment;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS students;

-- (2) Tables: dependency order
-- ---------------------------------------------------------------
-- (2.1) students, no fks
CREATE TABLE students (
    id      SERIAL  PRIMARY KEY,
    f_name  TEXT    NOT NULL,
    m_name  TEXT,
    l_name  TEXT    NOT NULL,
    email   TEXT    NOT NULL
);

-- (2.2) courses, no fks
CREATE TABLE courses (
    id      SERIAL  PRIMARY KEY,
    c_code  TEXT    NOT NULL UNIQUE,
    c_name  TEXT    NOT NULL,
    dept    TEXT    NOT NULL
);

-- (2.3) enrollment (fk → students.id, fk → courses.id)
CREATE TABLE enrollment (
   id           SERIAL  PRIMARY KEY,
   student_id   INT     NOT NULL,
   course_id    INT     NOT NULL,
   grade        TEXT,
   CONSTRAINT fk_enroll_students
       FOREIGN KEY (student_id)
       REFERENCES students(id)
       ON DELETE CASCADE
);

-- (3) Seed data
-- ---------------------------------------------------------------
-- (3.1) students
INSERT INTO students (f_name, m_name, l_name, email) VALUES
    ('Alice',       NULL,       'Johnson',      'alice.johnson@example.edu'),
    ('Bryce',       'Robert',   'Martinez',     'bryce.martinez@example.edu'),
    ('Carol',       NULL,      'Neru',         'carol.neru@example.edu'),
    ('David',       'Fraire',   'Sanchez',      'david.sanchez@example.edu'),
    ('Elizabeth',   NULL,       'Smith',        'eliza.smith@example.edu');

-- (3.2) courses
INSERT INTO courses (c_code, c_name, dept) VALUES
    ('CS101',       'Intro to Computer Science',        'CS'),
    ('MATH103',     'Intro to Home Finance',            'MATH'),
    ('ENG150',      'Intro to Classical Literature',    'ENG'),
    ('HIST210',     'World History',                    'HIST');

INSERT INTO enrollment (student_id, course_id, grade) VALUES
    (1,     1,      'A'),       -- Alice in CS101
    (1,     2,      'B+'),      -- Alice in MATH103
    (2,     1,      'A-'),      -- Bryce in CS101
    (3,     3,      'B'),       -- Carol in ENG150
    (3,     4,      'A'),       -- Carol in HIST210
    (4,     2,      'C+'),      -- David in MATH103
    (5,     1,      'B'),       -- Elizabeth in CS101
    (5,     3,      'A-');      -- Elizabeth in ENG150


DROP TABLE IF EXISTS performance_tests CASCADE;
DROP TABLE IF EXISTS vehicles CASCADE;
DROP TABLE IF EXISTS manufacturers CASCADE;
DROP TABLE IF EXISTS test_drivers CASCADE;

CREATE TABLE manufacturers (
    manufacturer_id SERIAL PRIMARY KEY,
    company_name VARCHAR(100) NOT NULL,
    country VARCHAR(50) NOT NULL,
    founded_year INTEGER,
    headquarters_city VARCHAR(100),
    specialty VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vehicles (
    vehicle_id SERIAL PRIMARY KEY,
    manufacturer_id INTEGER NOT NULL,
    model_name VARCHAR(100) NOT NULL,
    vehicle_type VARCHAR(20) CHECK (vehicle_type IN ('sports_car', 'luxury_sedan', 'suv', 'truck', 'muscle_car', 'supercar', 'compact_car', 'crossover')) NOT NULL,
    model_year INTEGER NOT NULL,
    engine_displacement DECIMAL(4,1),
    horsepower INTEGER NOT NULL,
    torque_lb_ft INTEGER,
    fuel_type VARCHAR(10) CHECK (fuel_type IN ('gasoline', 'diesel', 'hybrid', 'electric')) DEFAULT 'gasoline',
    weight_lbs INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (manufacturer_id) REFERENCES manufacturers(manufacturer_id) ON DELETE CASCADE
);

CREATE TABLE test_drivers (
    driver_id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    experience_years INTEGER,
    specialty VARCHAR(100),
    certification_level VARCHAR(10) CHECK (certification_level IN ('junior', 'senior', 'expert')) DEFAULT 'junior',
    hire_date DATE DEFAULT CURRENT_DATE
);

CREATE TABLE performance_tests (
    test_id SERIAL PRIMARY KEY,
    vehicle_id INTEGER NOT NULL,
    driver_id INTEGER NOT NULL,
    test_date DATE NOT NULL DEFAULT CURRENT_DATE,
    zero_to_sixty_seconds DECIMAL(3,1),
    quarter_mile_seconds DECIMAL(4,2),
    top_speed_mph INTEGER,
    braking_distance_ft INTEGER,
    track_name VARCHAR(100),
    weather_conditions VARCHAR(10) CHECK (weather_conditions IN ('sunny', 'cloudy', 'rainy', 'windy')) DEFAULT 'sunny',
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(vehicle_id) ON DELETE CASCADE,
    FOREIGN KEY (driver_id) REFERENCES test_drivers(driver_id) ON DELETE CASCADE
);

INSERT INTO manufacturers (company_name, country, founded_year, headquarters_city, specialty) VALUES
-- USA Manufacturers
('Ford Motor Company', 'USA', 1903, 'Dearborn', 'Trucks and Performance Cars'),
('General Motors', 'USA', 1908, 'Detroit', 'Muscle Cars and Trucks'),
('Dodge', 'USA', 1900, 'Auburn Hills', 'High-Performance Vehicles'),
('Tesla', 'USA', 2003, 'Austin', 'Electric Performance'),
-- German Manufacturers
('BMW', 'Germany', 1916, 'Munich', 'Luxury Performance'),
('Mercedes-AMG', 'Germany', 1967, 'Affalterbach', 'High-Performance Luxury'),
('Porsche', 'Germany', 1931, 'Stuttgart', 'Sports Cars'),
-- Japanese Manufacturers
('Toyota', 'Japan', 1937, 'Toyota City', 'Reliability and Efficiency'),
('Honda', 'Japan', 1948, 'Tokyo', 'Engineering Excellence'),
('Nissan', 'Japan', 1933, 'Yokohama', 'Performance and Innovation');

INSERT INTO vehicles (manufacturer_id, model_name, vehicle_type, model_year, engine_displacement, horsepower, torque_lb_ft, fuel_type, weight_lbs) VALUES
-- Ford vehicles
(1, 'Mustang GT', 'muscle_car', 2024, 5.0, 450, 410, 'gasoline', 3705),
(1, 'F-150 Raptor', 'truck', 2024, 3.5, 450, 510, 'gasoline', 5540),
(1, 'GT', 'supercar', 2024, 3.5, 647, 550, 'gasoline', 3054),
-- General Motors vehicles
(2, 'Corvette Z06', 'sports_car', 2024, 5.5, 670, 460, 'gasoline', 3434),
(2, 'Camaro ZL1', 'muscle_car', 2024, 6.2, 650, 650, 'gasoline', 3883),
(2, 'Escalade V', 'suv', 2024, 6.2, 682, 653, 'gasoline', 5881),
-- Dodge vehicles
(3, 'Challenger SRT Hellcat', 'muscle_car', 2024, 6.2, 717, 656, 'gasoline', 4448),
(3, 'Charger Scat Pack', 'luxury_sedan', 2024, 6.4, 485, 475, 'gasoline', 4268),
-- Tesla vehicles
(4, 'Model S Plaid', 'luxury_sedan', 2024, 0.0, 1020, 1050, 'electric', 4766),
(4, 'Model X Plaid', 'suv', 2024, 0.0, 1020, 1050, 'electric', 5390),
-- BMW vehicles
(5, 'M3 Competition', 'luxury_sedan', 2024, 3.0, 503, 479, 'gasoline', 3890),
(5, 'M5 CS', 'luxury_sedan', 2024, 4.4, 627, 553, 'gasoline', 4123),
(5, 'X5 M Competition', 'suv', 2024, 4.4, 617, 553, 'gasoline', 5290),
-- Mercedes-AMG vehicles
(6, 'GT 63 S', 'sports_car', 2024, 4.0, 630, 664, 'gasoline', 4078),
(6, 'C63 S', 'luxury_sedan', 2024, 4.0, 503, 516, 'gasoline', 4056),
(6, 'GLE 63 S', 'suv', 2024, 4.0, 603, 627, 'gasoline', 5467),
-- Porsche vehicles
(7, '911 Turbo S', 'sports_car', 2024, 3.8, 640, 590, 'gasoline', 3640),
(7, 'Cayenne Turbo', 'suv', 2024, 4.0, 541, 567, 'gasoline', 4795),
(7, 'Panamera Turbo S', 'luxury_sedan', 2024, 4.0, 620, 604, 'gasoline', 4343),
-- Toyota vehicles
(8, 'Supra 3.0', 'sports_car', 2024, 3.0, 382, 368, 'gasoline', 3397),
(8, 'Camry TRD V6', 'luxury_sedan', 2024, 3.5, 301, 267, 'gasoline', 3595),
(8, 'Highlander Hybrid', 'suv', 2024, 3.5, 243, 175, 'hybrid', 4510),
-- Honda vehicles
(9, 'Civic Type R', 'compact_car', 2024, 2.0, 315, 310, 'gasoline', 3125),
(9, 'NSX', 'supercar', 2024, 3.5, 573, 476, 'hybrid', 3803),
(9, 'Pilot', 'suv', 2024, 3.5, 280, 262, 'gasoline', 4319),
-- Nissan vehicles
(10, 'GT-R NISMO', 'sports_car', 2024, 3.8, 600, 481, 'gasoline', 3865),
(10, '370Z', 'sports_car', 2024, 3.7, 332, 270, 'gasoline', 3232),
(10, 'Armada', 'suv', 2024, 5.6, 400, 413, 'gasoline', 5902);

INSERT INTO test_drivers (first_name, last_name, experience_years, specialty, certification_level, hire_date) VALUES
('Mike', 'Johnson', 12, 'Sports Cars', 'expert', '2015-03-15'),
('Sarah', 'Chen', 8, 'SUVs and Trucks', 'senior', '2018-06-20'),
('David', 'Rodriguez', 15, 'Muscle Cars', 'expert', '2012-01-10'),
('Emily', 'Williams', 6, 'Electric Vehicles', 'senior', '2020-09-05'),
('Robert', 'Davis', 10, 'Luxury Sedans', 'senior', '2017-04-12'),
('Lisa', 'Anderson', 5, 'Compact Cars', 'junior', '2022-02-28');

INSERT INTO performance_tests (vehicle_id, driver_id, test_date, zero_to_sixty_seconds, quarter_mile_seconds, top_speed_mph, braking_distance_ft, track_name, weather_conditions) VALUES
(1, 3, '2024-04-15', 4.3, 12.8, 155, 108, 'Willow Springs', 'sunny'),
(4, 1, '2024-04-20', 2.6, 10.5, 194, 98, 'Laguna Seca', 'sunny'),
(7, 3, '2024-05-01', 3.6, 11.2, 196, 116, 'Road Atlanta', 'cloudy'),
(9, 4, '2024-05-10', 3.1, 11.4, 162, 103, 'Willow Springs', 'sunny'),
(11, 5, '2024-05-15', 3.8, 12.1, 180, 105, 'Virginia International', 'sunny'),
(17, 1, '2024-05-20', 3.2, 11.1, 205, 100, 'Laguna Seca', 'windy'),
(22, 1, '2024-05-25', 4.8, 13.2, 145, 112, 'Road Atlanta', 'cloudy'),
(24, 1, '2024-05-28', 3.0, 10.9, 191, 95, 'Virginia International', 'sunny');