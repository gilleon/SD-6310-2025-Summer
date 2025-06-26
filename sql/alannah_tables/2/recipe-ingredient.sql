


CREATE TABLE	recipe_ingredient (	
	recipe_id	INT NOT NULL,
	name	TEXT NOT NULL,
	qty	INT NOT NULL,
	unit_id	INT NOT NULL,
	FOREIGN KEY 	(recipe_id)
		REFERENCES recipe(id)
		ON DELETE CASCADE,
	FOREIGN KEY	(unit_id)
		REFERENCES unit(id)
		ON DELETE RESTRICT,
	PRIMARY KEY	(recipe_id, name)
);		

-- ( ,'', , ),

INSERT INTO recipe_ingredient ( recipe_id, name, qty, unit_id) VALUES
( 1,'lorem', 1, 1),
( 1,'ipsum', 0.5, 3),
( 1,'dolor', 0.25, 9),
( 1,'sit', 6, 10),
( 1,'amet', 3, 8),
( 1,'consectetur', 4, 3),
( 1,'adipiscing', 9, 8),
( 2,'elit', 1, 5),
( 2,'esit', 7, 5),
( 2,'sed', 3, 1),
( 2,'do', 8, 12),
( 2,'eiusmod', 5, 13),
( 2,'tempor', 2, 1),
( 3,'incididunt', 6, 4),
( 3,'ut', 5, 6),
( 3,'labore', 9, 12),
( 3,'et', 5, 14),
( 3,'dolore', 0.5, 2),
( 4,'magna', 2, 2),
( 4,'aliqua', 5, 6),
( 4,'Ut', 8, 7),
( 5,'enim', 5, 9),
( 5,'ad', 8, 5),
( 5,'minim', 5, 8),
( 5,'veniam', 1, 15),
( 5,'quis', 4, 14);
