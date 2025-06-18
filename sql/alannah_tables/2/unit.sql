

CREATE TABLE	unit (	
	id	SERIAL PRIMARY KEY,
	name 	TEXT NOT NULL,
	is_liquid	BOOLEAN NOT NULL DEFAULT FALSE
);		

-- ('', ),

INSERT INTO unit ( name, is_liquid ) VALUES
('teaspoon', FALSE), -- 1
('Tablespoon', FALSE), -- 2
('Cup', FALSE), -- 3
('gram', FALSE), -- 4
('ounce', FALSE), -- 5 
('pound', FALSE), -- 6
('teaspoon', TRUE), -- 7
('Tablespoon', TRUE), -- 8
('Cup', TRUE), -- 9
('Pint', TRUE), -- 10
('Quart', TRUE), -- 11
('Gallon', TRUE), -- 12 
('Fluid Ounce', TRUE), -- 13
('Milliliter', TRUE), -- 14
('Liter', TRUE); -- 15
