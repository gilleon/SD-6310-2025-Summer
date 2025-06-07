
-- 1) "Child” tables:

DROP TABLE IF EXISTS 	grocery_list;     -- grocery_list → grocery_categories, unit_types, pics
DROP TABLE IF EXISTS 	ingredients;      -- ingredients → recipes, unit_types, pics
DROP TABLE IF EXISTS 	directions;       -- directions → recipes
DROP TABLE IF EXISTS 	mp_contents;      -- mp_contents → week_mp, recipes
DROP TABLE IF EXISTS 	week_mp;          -- week_mp → mp_contents

-- 2) "Middle” tables:

DROP TABLE IF EXISTS 	nutrition_facts;  -- nutrition_facts → recipes 
DROP TABLE IF EXISTS 	recipe_modal;     -- recipes → recipe_cards, // highlights, author, etc.
DROP TABLE IF EXISTS 	recipe_cards;     -- recipes → recipe_categories, pics

-- 3) Lookup/reference tables: no FKs

DROP TABLE IF EXISTS 	recipe_categories;
DROP TABLE IF EXISTS 	grocery_categories;
DROP TABLE IF EXISTS 	unit_types;
DROP TABLE IF EXISTS 	pics;


-- ===========================================================
-- (3) Lookup/reference tables: no FKs
CREATE TABLE	pics	(	-- p_id
		id 	SERIAL	PRIMARY KEY,		
		pic_name	TEXT	NOT NULL,		
		pic_address	TEXT	NOT NULL		
	);					
						
						
						
CREATE TABLE	unit_types	(	-- u_id
		id 	SERIAL	PRIMARY KEY,		
		unit_name	TEXT	NOT NULL,		
		unit_next	TEXT	NOT NULL,		
		unit_prev	TEXT	NOT NULL,		
		unit_mod_next	TEXT	NOT NULL,		
		unit_mod_prev	TEXT	NOT NULL,		
		umn_convert	INT	NOT NULL,		
		ump_convert	INT	NOT NULL		
	);					
						
						
						
CREATE TABLE	grocery_categories	(	-- gcat_id
		id 	SERIAL	PRIMARY KEY,		
		cat_name	TEXT	NOT NULL,		
		cat_order	INT	NOT NULL		
	);					
						
						
						
CREATE TABLE	recipe_categories	(	-- recat_id
		id 	SERIAL	PRIMARY KEY,		
		recat_name	TEXT	NOT NULL,		
		recat_description	TEXT	NOT NULL		
	);					
						
						
						
CREATE TABLE	week_mp	(	-- wmp_id
		id 	SERIAL	PRIMARY KEY,		
		week_start_date	DATE	NOT NULL,		
		created	TIMESTAMP WITH TIME ZONE DEFAULT now(),			
		notes	TEXT	,		
		UNIQUE	(week_start_date)			
	);					


-- ===========================================================
-- (2) "Middle” tables:
CREATE TABLE	recipe_cards	(	-- recardo_id
		id 	SERIAL	PRIMARY KEY,		
		recipe_name	TEXT	NOT NULL,		
		recat_id	INT	NOT NULL,		
		p_id	INT	NOT NULL,		
		CONSTRAINT	fk_cards_recipe_categories
			FOREIGN KEY	(recat_id)		
			REFERENCES	recipe_categories(id),		
		CONSTRAINT	fk_cards_pics_id
			FOREIGN KEY	(p_id)		
			REFERENCES	pics(id)		
	);


CREATE TABLE	nutrition_facts	(	-- nufa_id
		id 	SERIAL	PRIMARY KEY,		
		recardo_id	INT	NOT NULL,		
		nu_carbs	INT	,		
		nu_fats	INT	,		
		nu_proteins	INT	,		
		nu_calories	INT	,		
		CONSTRAINT	fk_nutrition_recipe_cards_id
			FOREIGN KEY	(recardo_id)		
			REFERENCES	recipe_cards(id)		
			ON DELETE CASCADE			
	);					


CREATE TABLE	recipe_modal	(	-- remodal_id
		id 	SERIAL	PRIMARY KEY,		
		recardo_id	INT	NOT NULL,		
		recipe_highlight_1	TEXT	,		
		recipe_highlight_2	TEXT	,		
		recipe_highlight_3	TEXT	,		
		nufa_id	INT	,		
		CONSTRAINT	fk_modal_ recipe_card_id			
			FOREIGN KEY	(recardo_id)		
			REFERENCES	recipe_cards(id)		
			ON DELETE CASCADE,			
		CONSTRAINT	fk_modal_nutrition_facts_id			
			FOREIGN KEY	(nufa_id)		
			REFERENCES	nutrition_facts(id)		
			ON DELETE CASCADE			
	);					


-- ===========================================================
-- (1) "Child" tables:						
CREATE TABLE	mp_contents	(	-- mpc_id
		id 	SERIAL	PRIMARY KEY,		
		wmp_id	INT	NOT NULL,		
		day	INT 	NOT NULL,		
			CHECK (day_of_week BETWEEN 1 AND 7),			
		meal_time     	VARCHAR(20) 	NOT NULL, 		
		recardo_id 	INT 	NULL,		
		notes 	TEXT	NULL,		
		CONSTRAINT	fk_mpc_week_mp_id			
			FOREIGN KEY	(wmp_id)		
			REFERENCES week_mp(id)			
			ON DELETE CASCADE, 			
		CONSTRAINT	fk_mpc_recipe_cards_id			
			FOREIGN KEY	(recardo_id)		
			REFERENCES recipe_cards(id), 			
			ON DELETE CASCADE, 			
		UNIQUE 	(week_id, day_of_week, meal_time)			
	);				


CREATE TABLE	directions	(	-- dir_id
		id 	SERIAL	PRIMARY KEY,		
		recardo_id 	INT 	NOT NULL,	
		step_num	INT 	NOT NULL,		
		instruction	TEXT	NOT NULL,		
		CONSTRAINT	fk_dir_recipe_cards_id			
			FOREIGN KEY	(recardo_id)		
			REFERENCES recipe_cards(id)			
			ON DELETE CASCADE			
	);				


CREATE TABLE	ingredient_list	(	-- ingr_id
		id 	SERIAL	PRIMARY KEY,		
		recardo_id 	INT 	NOT NULL,	
		dir_id	INT 	NULL,	
		recipe_component	TEXT	NULL,		
		ingr_quantity	INT	NOT NULL,		
		u_id	INT	NOT NULL,	
		ingr_name	TEXT	NOT NULL,		
		prep_note	TEXT	NULL,		
		CONSTRAINT	fk_ingr_unit_types_id			
			FOREIGN KEY (u_id)			
			REFERENCES unit_type(id),			
		CONSTRAINT	fk_ingr_directions_id			
			FOREIGN KEY (dir_id)			
			REFERENCES directions(id)			
			ON DELETE CASCADE,			
		CONSTRAINT	fk_ingr_recipe_cards_id			
			FOREIGN KEY (recardo_id)			
			REFERENCES recipe_cards(id)			
			ON DELETE CASCADE			
	);				


CREATE TABLE	grocery_list	(	--  gl_id
		id 	SERIAL	PRIMARY KEY,		
		g_quantity	INT	NOT NULL,		
		u_id	INT	NOT NULL,
		g_name	TEXT	NOT NULL,		
		notes	TEXT	NULL,		
		recardo_id 	INT 	NULL, 
						
						
		CONSTRAINT	fk_gl_unit_types_id			
			FOREIGN KEY (u_id)			
			REFERENCES unit_types(id),			
		CONSTRAINT	fk_gl_recipe_cards_id			
			FOREIGN KEY (recardo_id)			
			REFERENCES recipe_cards(id)			
			ON DELETE CASCADE			
	);					
