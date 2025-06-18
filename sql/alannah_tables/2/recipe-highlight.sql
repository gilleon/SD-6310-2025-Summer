


CREATE TABLE	recipe_highlight (	
	id	SERIAL PRIMARY KEY,
	recipe_id	INT NOT NULL,
	text	   TEXT NOT NULL,
	position	INT NOT NULL,
	FOREIGN KEY (recipe_id)
		REFERENCES recipe(id)
		ON DELETE CASCADE
);		

-- ( , '', ),

INSERT INTO recipe_highlight (recipe_id, text, position) VALUES
( 1, 'highlight', 2),
( 1, 'do not make in bulk', 1),
( 2, 'highlight', 2),
( 2, 'fresh deli meat', 1),
( 3, 'fresh rosemary', 1),
( 3, 'highlight', 2),
( 4, 'highlight', 1),
( 4, 'highlight', 2),
( 5, 'highlight', 3),
( 5, 'proof 12 hours', 1),
( 5, 'bake @ 400ºF', 2),
( 6, 'highlight', 2),
( 6, 'walnuts', 1);