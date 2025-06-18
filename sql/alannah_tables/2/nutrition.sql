

CREATE TABLE	nutrition (	
	id	SERIAL PRIMARY KEY,
	recipe_id	INT NOT NULL,
	calories	INT NOT NULL,
	carbs	INT NOT NULL,
	fats	INT NOT NULL,
	proteins	INT NOT NULL
	FOREIGN KEY 	(recipe_id)
		REFERENCES recipe(id)
		ON DELETE CASCADE
);		

-- ( , , , , ),

INSERT INTO nutrition ( recipe_id, calories, carbs, fats, proteins ) VALUES
( 1, 0, 1, 2, 3),
( 2, 0, 1, 2, 3),
( 3, 0, 1, 2, 3),
( 4, 0, 1, 2, 3),
( 5, 0, 1, 2, 3),
( 6, 0, 1, 2, 3);