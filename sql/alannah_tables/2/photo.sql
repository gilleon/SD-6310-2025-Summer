

CREATE TABLE	photo (	
	id	SERIAL PRIMARY KEY,
	name 		TEXT NOT NULL,
	location	TEXT NOT NULL 
);		

-- ('', ''),

INSERT INTO photo ( name, location ) VALUES
('Default Dinner', 'not sure yet'),
('Default Ingredient', 'not sure yet'),
('Default Recipe', 'not sure yet');