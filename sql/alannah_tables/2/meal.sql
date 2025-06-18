


CREATE TABLE	meal (	
	id	SERIAL PRIMARY KEY,
	name	TEXT NOT NULL,
	slot	INT NOT NULL
);		

-- ('', ),

INSERT INTO meal ( name, slot ) VALUES
('Morning Snack', 1),
('Breakfast', 2),
('Second Breakfast', 3),
('Elevenses', 4),
('Lunch', 5),
('Afternoon Tea', 6),
('Dinner', 7),
('Supper', 8),
('Dessert', 9),
('Snack', 10);