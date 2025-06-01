DROP TABLE IF EXISTS actors;


DROP TABLE IF EXISTS directors;


DROP TABLE IF EXISTS movies;
DROP TABLE IF EXISTS units;
DROP TABLE IF EXISTS players;
DROP TABLE IF EXISTS boards;
DROP TABLE IF EXISTS games;


CREATE TABLE movies (id SERIAL PRIMARY KEY,
                               title VARCHAR(100),
                                     release_year INT, genre VARCHAR(50));


INSERT INTO movies (title, release_year, genre)
VALUES ('Inception', 2010, 'Science Fiction'),
       ('The Godfather', 1972, 'Crime'),
       ('Pulp Fiction', 1994, 'Crime'),
       ('The Shawshank Redemption', 1994, 'Drama'),
       ('The Matrix', 1999, 'Science Fiction'),
       ('My AI Generated Movie', 2025, 'Who Knows?'),
       ('Milo and Otis', 1986, 'Adventure');


CREATE TABLE directors (id SERIAL PRIMARY KEY,
                                  name VARCHAR(100),
                                       movie_id INT,
                        FOREIGN KEY (movie_id) REFERENCES movies(id));


INSERT INTO directors (name, movie_id)
VALUES ('Christopher Nolan', 1),
       ('Francis Ford Coppola', 2),
       ('Quentin Tarantino', 3),
       ('Frank Darabont', 4),
       ('Lilly Wachowski', 5),
       ('Lana Wachowski', 5);


INSERT INTO directors (name)
VALUES ('Brayden Connole');


CREATE TABLE actors (id SERIAL PRIMARY KEY,
                               name VARCHAR(100),
                                    movie_id INT,
                     FOREIGN KEY (movie_id) REFERENCES movies(id));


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


-- ============================================================================================================================================
-- Patient Data
-- ============================================================================================================================================

DROP TABLE IF EXISTS a_p;
DROP TABLE IF EXISTS job_code;
DROP TABLE IF EXISTS clinic;
DROP TABLE IF EXISTS providers;
DROP TABLE IF EXISTS e_contact;
DROP TABLE IF EXISTS accounts;
DROP TABLE IF EXISTS clients;


CREATE TABLE clients (
    id 			SERIAL 		PRIMARY KEY,
    f_name 		TEXT 		NOT NULL,
    m_name 		TEXT,
    l_name 		TEXT 		NOT NULL,
    c_a_n 		INT 		NOT NULL UNIQUE
);

CREATE TABLE accounts (
    id 				SERIAL 		PRIMARY KEY,
    client_id 		INT 		NOT NULL,
    pref_name 		TEXT,
    gender 			TEXT 		NOT NULL,
    dob 			DATE 		NOT NULL,
    auto_pay 		BOOLEAN 	DEFAULT FALSE,
    card_on_file 	TEXT,
    balance 		NUMERIC(10,2) DEFAULT 0.00,
    receipt 		BOOLEAN 	DEFAULT TRUE,
    bill_due 		DATE,
    CONSTRAINT fk_accounts_clients
        FOREIGN KEY (client_id) 
        REFERENCES clients(id)
);

CREATE TABLE e_contact (
    id 				SERIAL 		PRIMARY KEY,
    client_id 		INT			NOT NULL,
    f_name 			TEXT 		NOT NULL,
    m_name 			TEXT,
    l_name 			TEXT 		NOT NULL,
    relationship 	TEXT 		NOT NULL,
    phone_number 	TEXT 		NOT NULL,
    po_attorney 	BOOLEAN 	DEFAULT FALSE,
    CONSTRAINT fk_accounts_clients
        FOREIGN KEY (client_id) 
        REFERENCES clients(id)
);


CREATE TABLE clinic (
    id 				SERIAL		PRIMARY KEY,
    clinic_name 	TEXT 		NOT NULL,
    clinic_address 	TEXT 		NOT NULL,
    clinic_phone 	TEXT 		NOT NULL,
    clinic_website	TEXT 		NOT NULL
);

CREATE TABLE providers (
    id 				SERIAL 		PRIMARY KEY,
    f_name 			TEXT 		NOT NULL,
    m_name 			TEXT,
    l_name 			TEXT 		NOT NULL,
    md_type 		TEXT 		NOT NULL,
    clinic_id 		INT 		NOT NULL, 
    md_extension	INT,
    record_access 	TEXT 		NOT NULL,
    CONSTRAINT fk_accounts_clients
        FOREIGN KEY (client_id) 
        REFERENCES clients(id)
);

CREATE TABLE job_code (
    id 				SERIAL 		PRIMARY KEY,
    job_title 		TEXT 		NOT NULL
);

CREATE TABLE a_p (
    id 				SERIAL 		PRIMARY KEY,
    client_id 		INT 		NOT NULL,
    providers_id 	INT 		NOT NULL,
    compile 		BOOLEAN 	DEFAULT FALSE,
    CONSTRAINT fk_ap_clients
        FOREIGN KEY (client_id) 
        REFERENCES client(id),
    CONSTRAINT fk_ap_providers
        FOREIGN KEY (provider_id) 
        REFERENCES provider(id)
);

INSERT INTO client (
    f_name, m_name, l_name, c_a_n
) VALUES 
    (	'Alfred',		 NULL, 			'Christopherson',	12123321),
    (	'Beatrice',		'Mackenzie',	'Sorenson',			23234432),
    (	'Clarence',		'Eustace',		'Scrubb',			34345543),
    (	'David',		'Oliver',		'Montgomery',		45456654),
    (	'Evan',			'Thomas',		'Patterson',		56567765),
    (	'Frederic',		'Alexander',	'Ramirez',			67678876),
    (	'Georgianna',	'Rose',			'Fitzgerald',		78789987),
    (	'Hariette',		'Mae',			'Sullivan',			89890098),
    (	'Isla',			'Jeanine',		'Carter',			90901109),
    (	'Jacob',		'Henry',		'Thompson',			10101010),
    (	'Katrina',		'Elise',		'Wallace',			11111111),
    (	'Leah',			'Taylor',		'Brooks',			12121212),
    (	'Matthew',		'John',			'Taylor',			13131313),
    (	'Nathaniel',	'Paul',			'Morgan',			14141414),
    (	'Ophelia',		'Grace',		'Knight',			15151515),
    (	'Peter',		'Edward',		'Hughes',			16161616),
    (	'Quentin',		'Michael',		'Chang',			17171717),
    (	'Rachel',		'Anne',			'Diaz',				18181818),
    (	'Sophia',		'Marie',		'Bryant',			19191919),
    (	'Theodore',		'Simon',		'Reed',				20202020),
    (	'Ulyses',		'Marcus',		'Lang',				21212121),
    (	'Victor',		'Lawrence',		'Kim',				22222222),
    (	'Walter',		'James',		'Foster',			23232323),
    (	'Xerxes',		'Georgios',		'Papadopoulos',		24242424),
    (	'Yvette',		'Coll',			'Dubois',			25252525),
    (	'Ziva',			'Noor',			'Khan',				26262626);

INSERT INTO accounts (
    client_id, pref_name, gender, dob, auto_pay, card_on_file, balance, receipt, bill_due
) VALUES
    (	1,	'Alfred',		'M',	1962-02-14,	TRUE,	1111222233334444,	0.00		TRUE,	15	),
    (	2,	'Betty',		'F',	2001-06-24,	TRUE,	2222333344445555,	-25.00,		TRUE,	15	),
    (	3,	'Clarence',		'M',	1995-01-01,	TRUE,	3333444455556666,	0.00		FALSE,	15	),
    (	4,	'David',		'M',	1980-07-12,	TRUE,	4444555566667777,	0.00		TRUE,	15	),
    (	5,	'Evan',			'M',	1985-11-05,	TRUE,	5555666677778888,	0.00		TRUE,	15	),
    (	6,	'Fred',			'F',	1975-03-27,	TRUE,	6666777788889999,	0.00		TRUE,	15	),
    (	7,	'Georgianna',	'F',	1992-08-19,	TRUE,	7777888899990000,	0.00		TRUE,	15	),
    (	8,	'Hariette',		'F',	1988-10-30,	TRUE,	8888999900001111,	0.00		TRUE,	15	),
    (	9,	'Isla',			'F',	1999-04-22,	TRUE,	9999000011112222,	0.00		TRUE,	15	),
    (	10,	'Jake',			'M',	1982-09-15,	TRUE,	0000111122223333,	0.00		TRUE,	15	),
    (	11,	'Trina',		'F',	1991-02-11,	TRUE,	1234432112344321,	0.00		TRUE,	15	),
    (	12,	'Leah',			'F',	1994-05-09,	TRUE,	4321123443211234,	0.00		TRUE,	15	),
    (	13,	'Matt',			'M',	1986-12-02,	TRUE,	3456345634563456,	0.00		TRUE,	15	),
    (	14,	'Nate',			'M',	1978-06-17,	TRUE,	4567456745674567,	0.00		TRUE,	15	),
    (	15,	'Ophelia',		'F,'	1993-07-25,	TRUE,	5678567856785678,	0.00		TRUE,	15	),
    (	16,	'Peter',		'M',	1984-01-03,	TRUE,	6789678967896789,	0.00		TRUE,	15	),
    (	17,	'Quin',			'M',	1979-09-30,	TRUE,	7890789078907890,	0.00		TRUE,	15	),
    (	18,	'Rachel',		'F',	1987-03-14,	TRUE,	8901890189018901,	0.00		TRUE,	15	),
    (	19,	'Sophia',		'F',	1990-01-29,	TRUE,	9012901290129012,	0.00		TRUE,	15	),
    (	20,	'Reed',			'M',	1983-11-07,	TRUE,	123012301230123,	0.00		TRUE,	15	),
    (	21,	'Ulyses',		'M',	1977-02-02,	TRUE,	2345234523452345,	0.00		TRUE,	15	),
    (	22,	'Victor',		'M',	1981-10-09,	TRUE,	3456345634563456,	0.00		TRUE,	15	),
    (	23,	'Walter',		'M',	1976-06-12,	TRUE,	4567456745674567,	0.00		TRUE,	15	),
    (	24,	'Xerxes',		'M',	1984-05-05,	TRUE,	5678567856785678,	0.00		TRUE,	15	),
    (	25,	'Yvette',		'F',	1989-12-28,	TRUE,	6789678967896789,	0.00		TRUE,	15	),
    (	26,	'Ziva',			'F',	1995-09-09,	TRUE,	7890789078907890,	0.00		TRUE,	15	);

INSERT INTO e_contact (
    f_name, m_name, l_name, relationship, phone_number, po_attorney
) VALUES
    (	1,	'Emilia',	NULL,			'Campbell',			'Mother',		'(123) 345-4567',	TRUE	),
    (	1,	'Alfred',	'Nolan',		'Christopherson',	'Father',		'(123) 234-3456',	TRUE	),
    (	2,	'Clara',	NULL,			'Sorenson',			'Spouse',		'(345) 456-5678',	TRUE	),
    (	3,	'Miriah',	NULL,			'Peterson',			'Girlfriend',	'(456) 567-6789',	FALSE	),
    (	4,	'Janet',	'Louise',		'Montgomery',		'Mother',		'(321) 654-7654',	TRUE	),
    (	5,	'William',	'Thomas',		'Patterson',		'Father',		'(432) 765-8765',	TRUE	),
    (	6,	'Alice',	'Marie',		'Ramirez',			'Sister',		'(543) 876-9876',	FALSE	),
    (	7,	'Robert',	'James',		'Fitzgerald',		'Father',		'(654) 987-0987',	TRUE	),
    (	8,	'Helen',	'May',			'Sullivan',			'Mother',		'(765) 098-1098',	TRUE	),
    (	9,	'Mark',		'Daniel',		'Carter',			'Partner',		'(876) 109-2109',	FALSE	),
    (	10,	'Emily',	'Rose',			'Thompson',			'Spouse',		'(987) 210-3210',	TRUE	),
    (	11,	'Steven,'	'Paul',			'Wallace',			'Father',		'(876) 543-2109',	TRUE	),
    (	12,	'Monica',	'Lynn',			'Brooks',			'Mother',		'(765) 432-1098',	TRUE	),
    (	13,	'Daniel',	'James',		'Taylor',			'Brother',		'(654) 321-0987',	FALSE	),
    (	14,	'Patricia',	'Anne',			'Morgan',			'Spouse',		'(543) 210-9876',	TRUE	),
    (	15,	'Gregory',	'Michael',		'Knight',			'Father',		'(432) 109-8765',	TRUE	),
    (	16,	'Sarah',	'Elizabeth',	'Hughes',			'Sister',		'(321) 098-7654',	FALSE	),
    (	17,	'Anthony',	'David',		'Chang',			'Father',		'(210) 987-6543',	TRUE	),
    (	18,	'Laura',	'Christine',	'Diaz',				'Mother',		'(109) 876-5432',	TRUE	),
    (	19,	'Matthew',	'John',			'Bryant',			'Brother',		'(098) 765-4321',	FALSE	),
    (	20,	'Angela',	'Marie',		'Reed',				'Spouse',		'(987) 654-3210',	TRUE	),
    (	21,	'Marcus',	'Allen',		'Lang',				'Father',		'(876) 543-2109',	TRUE	),
    (	22,	'Linda',	'Catherine',	'Kim',				'Mother',		'(765) 432-1098',	TRUE	),
    (	23,	'Patrick',	'Joseph',		'Foster',			'Brother',		'(654) 321-0987',	FALSE	),
    (	24,	'Sophia',	'Grace',		'Papadopoulos',		'Spouse',		'(543) 210-9876',	TRUE	),
    (	25,	'Jonathan',	'Lee',			'Dubois',			'Father',		'(432) 109-8765',	TRUE	),
    (	26,	'Fatima',	'Noor',			'Khan',				'Mother',		'(321) 098-7654',	TRUE	);

INSERT INTO providers (
    f_name, m_name, l_name, md_type, clinic_id, md_extension, record_access
) VALUES
    (	'Michael',		'Aldrin',	'Turp',		3,	1,	4481,	'R/W/U'	),
    (	'Sarah',		'Lynn',		'Owens',	1,	2,	8111,	'R/W/U'	),
    (	'Linda',		'Kirk',		'Campbell',	6,	4,	NULL,	'R/W/U'	),
    (	'John',			'Patric',	'Thomas',	3,	1,	4489,	'R/W/U'	),
    (	'Karen',		'Stella',	'Olson',	5,	5,	NULL,	'R/W/U'	),
    (	'Steven',		'Reynolds',	'Howard',	2,	3,	NULL,	'R/W/U'	),
    (	'Patricia',		'Marie',	'Leonard',	4,	6,	2522,	'R/W/U'	),
    (	'Christopher',	'James',	'Bennet',	3,	1,	4487,	'R/W/U'	),
    (	'Emma',			'Louise',	'Clark',	4,	6,	3333,	'R/W/U'	);

INSERT INTO clinic (
    clinic_name, clinic_address, clinic_phone, clinic_website
) VALUES
    (	'Mountain General Hospital',
    	'General, Mountain Hospital | 1465 & 1300 Victory Rd, Houston, TX, 12345-1234',		
        '(000) 234-1234',	
        'https://mountain_hospital.md/general'
    ),
    (	'Mountain Hospital Cardiology',		
        'Cardiology, Mountain Hospital | 1465 & 1301 Victory Rd, Houston, TX, 12345-1235',	
        '(000) 234-1234',	
        'https://mountain_hospital.md/cardiology'
    ),
    (	'Mountain Hospital Dermatology',	
        'Dermatology, Mountain Hospital | 1465 & 1302 Victory Rd, Houston, TX, 12345-1236',	
        '(000) 345-1234',	
        'https://mountain_hospital.md/dermatology'
    ),
    (	'Mountain Hospital Urology',		
        'Urology, Mountain Hospital | 1465 & 1303 Victory Rd, Houston, TX, 12345-1237',		
        '(000) 456-1234',	
        'https://mountain_hospital.md/urology'
    ),
    (	'Monarch OB & GYN',					
        'Monarch OB & GYN | 1404 & 1212 Victory Rd, Houston, TX, 12345-1237',				
        '(111) 345-6789',	
        'https://monarch_obgyn.md'
    ),
    (	'Sparrow Cancer Clinic',			
        'Sparrow Cancer Clinic | 1404 & 1230 B Victory Rd, Houston, TX, 12345-1238',		
        '(222) 123-146',	
        'https://sparrow.md'
    );

INSERT INTO job_code (job_title) VALUES
    (	'Cardiologist'),
    (	'Dermatologist'),
    (	'General Practitioner'),
    (	'Oncologist'),
    (	'OB/GYN'),
    (	'Urologist',);

INSERT INTO a_p (client_id, provider_id, compile) VALUES
    (	1,	1,	TRUE	),
    (	1,	2,	TRUE	),
    (	1,	3,	TRUE	),
    (	2,	4,	TRUE	),
    (	2,	5,	TRUE	),
    (	3,	6,	FALSE	),
    (	3,	7,	TRUE	),
    (	3,	8,	TRUE	),
    (	4,	1,	TRUE	),
    (	5,	4,	TRUE	),
    (	6,	8,	TRUE	),
    (	7,	5,	TRUE	),
    (	7,	1,	TRUE	),
    (	8,	5,	TRUE	),
    (	8,	4,	TRUE	),
    (	9,	8,	TRUE	),
    (	9,	5,	TRUE	),
    (	10,	1,	TRUE	),
    (	11,	5,	TRUE	),
    (	11,	4,	TRUE	),
    (	12,	8,	TRUE	),
    (	12,	5,	TRUE	),
    (	13,	1,	TRUE	),
    (	14,	4,	TRUE	),
    (	15,	8,	TRUE	),
    (	15,	5,	TRUE	),
    (	16,	1,	TRUE	),
    (	17,	4,	TRUE	),
    (	18,	5,	TRUE	),
    (	18,	8,	TRUE	),
    (	19,	5,	TRUE	),
    (	19,	1,	TRUE	),
    (	20,	4,	TRUE	),
    (	21,	8,	TRUE	),
    (	22,	1,	TRUE	),
    (	23,	4,	TRUE	),
    (	24,	8,	TRUE	),
    (	25,	5,	TRUE	),
    (	25,	1,	TRUE	),
    (	26,	5,	TRUE	),
    (	26,	4,	TRUE	);