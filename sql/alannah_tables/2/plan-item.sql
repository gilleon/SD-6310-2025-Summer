


CREATE TABLE	plan_item (	
	week_day_id	INT NOT NULL,
	meal_id	INT NOT NULL,
	recipe_id	INT NOT NULL,
	note	TEXT
	PRIMARY KEY 	(week_day_id, meal_id),
	FOREIGN KEY	(week_day_id)
		REFERENCES week_day(id)
		ON DELETE CASCADE,
	FOREIGN KEY	(meal_id)
		REFERENCES meal(id)
		ON DELETE CASCADE,
	FOREIGN KEY	(recipe_id)
		REFERENCES recipe(id)
		ON DELETE SET NULL
);		

-- ( , , , ''),

INSERT INTO plan_item ( week_day _id, meal_id, recipe_id, note ) VALUE
( , , , ''),
( , , , ''),
( , , , ''),
( , , , ''),
( , , , ''),
( , , , ''),
( , , , ''),
( , , , ''),
( , , , ''),
( , , , ''),
( , , , '');