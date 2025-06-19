


CREATE TABLE	recipe_highlight (	
	id	SERIAL PRIMARY KEY,
	recipe_id	INT NOT NULL,
	text	TEXT NOT NULL,
	position	INT NOT NULL
	FOREIGN KEY 	(recipe_id)
		REFERENCES recipe(id)
		ON DELETE CASCADE
);		

-- ( , '', ),

INSERT INTO recipe_highlight (recipe_id, text, position) VALUES
( , '', ),
( , '', ),
( , '', ),
( , '', ),
( , '', ),
( , '', ),
( , '', ),
( , '', ),
( , '', ),
( , '', ),
( , '', ),
( , '', ),
( , '', ),