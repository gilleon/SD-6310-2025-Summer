-- ========================================================
-- Holiday/Birthday Reminder App Tables
-- File: sql/holiday-app/reset-holiday-db.sql
-- ========================================================

-- Drop tables if they exist (in reverse dependency order)
DROP TABLE IF EXISTS gift_ideas;
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS people;

-- (1) People table - First resource
CREATE TABLE people (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    birthday DATE,
    relationship VARCHAR(50), -- 'family', 'friend', 'coworker', etc.
    notes TEXT
);

-- (2) Events table - Second resource  
CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL, -- 'Christmas', 'Mother\'s Day', 'Anniversary'
    event_type VARCHAR(50) NOT NULL, -- 'holiday', 'anniversary', 'special_occasion'
    event_date DATE, -- NULL for birthdays (stored in people table)
    recurring BOOLEAN DEFAULT true, -- Most holidays recur annually
    description TEXT
);

-- (3) Gift Ideas table - Third resource (with foreign keys)
CREATE TABLE gift_ideas (
    id SERIAL PRIMARY KEY,
    person_id INTEGER NOT NULL REFERENCES people(id) ON DELETE CASCADE,
    event_id INTEGER REFERENCES events(id) ON DELETE SET NULL,
    idea VARCHAR(200) NOT NULL,
    description TEXT,
    price_range VARCHAR(50),
    status VARCHAR(20) DEFAULT 'idea' CHECK (status IN ('idea', 'purchased', 'given')),
    url VARCHAR(500)
);

-- Insert sample data
-- --------------------------------------------------------

-- Sample people
INSERT INTO people (name, birthday, relationship, notes) VALUES
('Mom', '1965-03-15', 'family', 'Loves gardening and cooking'),
('Dad', '1963-07-22', 'family', 'Into woodworking and golf'),
('Sarah (Sister)', '1992-11-08', 'family', 'Fashion enthusiast, lives in Seattle'),
('Jake (Best Friend)', '1995-06-12', 'friend', 'Gamer and tech lover'),
('Emily (Coworker)', '1988-09-30', 'coworker', 'Coffee addict, has two cats');

-- Sample events
INSERT INTO events (name, event_type, event_date, recurring, description) VALUES
('Christmas', 'holiday', '2025-12-25', true, 'Annual Christmas celebration'),
('Mother''s Day', 'holiday', '2025-05-11', true, 'Second Sunday in May'),
('Father''s Day', 'holiday', '2025-06-15', true, 'Third Sunday in June'),
('Thanksgiving', 'holiday', '2025-11-27', true, 'Fourth Thursday in November'),
('Valentine''s Day', 'holiday', '2025-02-14', true, 'February 14th');

-- Sample gift ideas
INSERT INTO gift_ideas (person_id, event_id, idea, description, price_range, status, url) VALUES
-- Christmas gifts
(1, 1, 'Herb Garden Kit', 'Indoor herb growing kit for the kitchen', '$30-50', 'idea', 'https://example.com/herb-kit'),
(1, 1, 'Cooking Class', 'Local cooking class for pasta making', '$75-100', 'idea', NULL),
(2, 1, 'Golf Lessons', 'Package of 5 golf lessons with pro', '$200-300', 'idea', NULL),
(3, 1, 'Designer Scarf', 'Silk scarf from her favorite brand', '$100-150', 'purchased', 'https://example.com/scarf'),

-- General birthday gifts (not tied to specific events)
(4, NULL, 'Gaming Headset', 'Wireless gaming headset with noise cancellation', '$100-200', 'idea', 'https://example.com/headset'),
(4, NULL, 'Mechanical Keyboard', 'RGB mechanical keyboard for gaming setup', '$150-200', 'idea', NULL),
(5, NULL, 'Coffee Subscription', '3-month specialty coffee subscription', '$60-80', 'idea', 'https://example.com/coffee'),

-- Mother's Day
(1, 2, 'Spa Day Package', 'Day spa package with massage and facial', '$200-250', 'idea', NULL),
(1, 2, 'Personalized Jewelry', 'Necklace with kids birthstones', '$80-120', 'idea', NULL),

-- Father's Day  
(2, 3, 'Woodworking Tools', 'Set of carving chisels', '$75-100', 'idea', NULL),
(2, 3, 'Golf Accessories', 'Personalized golf balls and tees', '$40-60', 'idea', NULL);