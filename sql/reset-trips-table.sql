DROP TABLE IF EXISTS activites;
DROP TABLE IF EXISTS trips;

CREATE TABLE trips (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  destination VARCHAR(255) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  CONSTRAINT end_date_after_start_date CHECK (end_date >= start_date)
);

WITH generated_trips AS (
  SELECT
    (ARRAY['Summer Vacation', 'Winter Getaway', 'Business Conference', 'Weekend Escape', 'Adventure Tour', 'Cultural Exploration', 'Road Trip', 'Family Holiday'])[floor(random() * 8) + 1] AS name,
    (ARRAY['Paris, France', 'Tokyo, Japan', 'New York, USA', 'London, UK', 'Sydney, Australia', 'Rome, Italy', 'Cairo, Egypt', 'Rio de Janeiro, Brazil'])[floor(random() * 8) + 1] AS destination,
    (CURRENT_DATE + (floor(random() * 365) - 180) * '1 day'::interval)::DATE AS start_date
  FROM generate_series(1, 15)
)
INSERT INTO trips (name, destination, start_date, end_date)
SELECT
  name || ' to ' || destination,
  destination,
  start_date,
  start_date + (floor(random() * 12) + 3) * '1 day'::interval
FROM generated_trips;

CREATE TABLE activities (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description VARCHAR(255),
  tripId INT NOT NULL,
  created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tripId) REFERENCES trips(id)
);

INSERT INTO activities (title, description, tripId)
VALUES
  ('Eat Pizza', 'Pizza is delicious you better not deny', 1),
  ('Go Rock Climbing', 'Pretty nice climbing gyms here', 5),
  ('Find a ramen spot', 'Im going to be hungry if we dont go...', 3);