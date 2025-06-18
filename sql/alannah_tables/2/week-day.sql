


CREATE TABLE week_day (	
  id	SERIAL PRIMARY KEY,
  name	VARCHAR(10) NOT NULL,
  slot	INT NOT NULL
);				

-- ( , ''),

INSERT INTO week_day ( name, slot ) VALUES
('Monday', 1),
('Tuesday', 2),
('Wednesday', 3),
('Thursday', 4),
('Friday', 5),
('Saturday', 6),
('Sunday', 7);