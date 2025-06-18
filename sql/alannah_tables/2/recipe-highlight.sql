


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
( 1, 'highlight', ),
( 1, 'do not make in bulk', ),
( 2, 'highlight', ),
( 2, 'fresh deli meat', ),
( 3, 'fresh rosemary', ),
( 3, 'highlight', ),
( 4, 'highlight', ),
( 4, 'highlight', ),
( 5, 'highlight', ),
( 5, 'proof 12 hours', ),
( 5, 'bake @ 400ºF', ),
( 6, 'highlight', ),
( 6, 'walnuts', );