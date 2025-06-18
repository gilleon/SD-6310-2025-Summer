


CREATE TABLE	plan_item (	
	week_id 	INT NOT NULL,
	week_day_id	INT NOT NULL,
	meal_id	INT NOT NULL,
	recipe_id	INT NOT NULL,
	note	TEXT
	PRIMARY KEY 	(week_id, week_day_id, meal_id),
	FOREIGN KEY (week_id)
		REFERENCES week(id)
		ON DELETE CASCADE,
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

-- ( , , , , ''),

INSERT INTO plan_item ( week_id, week_day_id, meal_id, recipe_id, note ) VALUE
(	1	,	1	,	7	,	3	,	NULL	),
(	1	,	2	,	7	,	3	,	NULL	),
(	1	,	3	,	7	,	3	,	NULL	),
(	1	,	4	,	7	,	3	,	NULL	),
(	1	,	5	,	7	,	3	,	NULL	),
(	1	,	6	,	7	,	3	,	NULL	),
(	1	,	7	,	7	,	3	,	NULL	),
(	1	,	7	,	9	,	6	,	"purchase @ costco"	),
(	2	,	1	,	7	,	3	,	NULL	),
(	2	,	2	,	7	,	3	,	NULL	),
(	2	,	3	,	7	,	3	,	NULL	),
(	2	,	4	,	7	,	3	,	NULL	),
(	2	,	5	,	7	,	3	,	NULL	),
(	2	,	6	,	7	,	3	,	"fresh rosemary for steaks"	),
(	2	,	7	,	7	,	3	,	NULL	),
(	2	,	7	,	9	,	6	,	NULL	),
(	3	,	1	,	7	,	3	,	NULL	),
(	3	,	2	,	7	,	3	,	NULL	),
(	3	,	3	,	7	,	3	,	NULL	),
(	3	,	4	,	7	,	3	,	NULL	),
(	3	,	5	,	7	,	3	,	NULL	),
(	3	,	6	,	7	,	3	,	NULL	),
(	3	,	7	,	7	,	3	,	NULL	),
(	3	,	7	,	9	,	6	,	NULL	),
(	4	,	1	,	7	,	3	,	NULL	),
(	4	,	2	,	7	,	3	,	NULL	),
(	4	,	3	,	7	,	3	,	NULL	),
(	4	,	4	,	7	,	3	,	NULL	),
(	4	,	5	,	7	,	3	,	NULL	),
(	4	,	6	,	7	,	3	,	NULL	),
(	4	,	7	,	7	,	3	,	NULL	),
(	4	,	7	,	9	,	6	,	NULL	);