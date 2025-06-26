


CREATE TABLE	recipe (	
	id	SERIAL PRIMARY KEY,
	name	TEXT NOT NULL,
	photo_id	INT,
	cat_id		INT,
	FOREIGN KEY (photo_id)	
		REFERENCES photo(id)
		ON DELETE SET NULL,
	FOREIGN KEY (cat_id)	
		REFERENCES category(id)
		ON UPDATE CASCADE
		ON DELETE SET NULL
);		

-- ('', , ),

INSERT INTO recipe ( name, photo_id, cat_id) VALUES
('My First Recipe', 3, 14), -- breakfast 1
('My Second Recipe', 3, 15), -- sandwich 2
('My Third Recipe', 3, 17), -- beef 3 
('My Fourth Recipe', 3, 23), -- veg 4
('My Fifth Recipe', 3, 28), -- bread 5
('My Sixth Recipe', 3, 37); -- cake 6