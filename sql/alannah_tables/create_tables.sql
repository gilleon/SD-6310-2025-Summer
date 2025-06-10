
-- 1) "Child” tables:

DROP TABLE IF EXISTS 	grocery_list;     -- grocery_list → grocery_categories, unit_types, pics
DROP TABLE IF EXISTS 	ingredients;      -- ingredients → recipes, unit_types, pics
DROP TABLE IF EXISTS 	directions;       -- directions → recipes
DROP TABLE IF EXISTS 	mp_contents;      -- mp_contents → week_mp, recipes
DROP TABLE IF EXISTS 	week_mp;          -- week_mp → mp_contents

-- 2) "Middle” tables:

DROP TABLE IF EXISTS 	recipe_modal;     -- recipes → recipe_cards, // highlights, author, etc.
DROP TABLE IF EXISTS 	nutrition_facts;  -- nutrition_facts → recipes 
DROP TABLE IF EXISTS 	recipe_cards;     -- recipes → recipe_categories, pics

-- 3) "Parent" tables: no FKs

DROP TABLE IF EXISTS 	recipe_categories;
DROP TABLE IF EXISTS 	grocery_categories;
DROP TABLE IF EXISTS 	unit_types;
DROP TABLE IF EXISTS 	pics;


-- ===========================================================
-- Create Columns for each table
-- ===========================================================

-- (3) "Parent" tables: no FKs

CREATE TABLE pics ( -- p_id
  id          SERIAL PRIMARY KEY,
  pic_name    TEXT   NOT NULL,
  pic_address TEXT   NOT NULL
);



CREATE TABLE unit_types ( -- u_id
  id            SERIAL PRIMARY KEY,
  unit_name     TEXT   NOT NULL,
  unit_next     TEXT   NOT NULL,
  unit_prev     TEXT   NOT NULL,
  unit_mod_next TEXT   NOT NULL,
  unit_mod_prev TEXT   NOT NULL,
  umn_convert   INT    NOT NULL,
  ump_convert   INT    NOT NULL
);



CREATE TABLE grocery_categories ( -- gcat_id
  id        SERIAL PRIMARY KEY,
  cat_name  TEXT   NOT NULL,
  cat_order INT    NOT NULL
);



CREATE TABLE recipe_categories ( -- recat_id
  id                 SERIAL PRIMARY KEY,
  recat_name         TEXT   NOT NULL,
  recat_description  TEXT   NOT NULL
);


CREATE TABLE	week_mp	(	-- wmp_id
    id 	SERIAL	PRIMARY KEY,		
    week_start_date	DATE	NOT NULL,		
    notes	TEXT	
);


-- (2) "Middle” tables:

CREATE TABLE	recipe_cards	(	-- recardo_id
    id 			SERIAL	PRIMARY KEY,		
    recipe_name	TEXT	NOT NULL,		
    recat_id	INT		NOT NULL,		
    p_id		INT		NOT NULL,		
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
    nu_calories	INT	,	
    nu_carbs	INT	,		
    nu_fats		INT	,		
    nu_proteins	INT	,		
    CONSTRAINT	fk_nutrition_recipe_cards_id
        FOREIGN KEY	(recardo_id)		
        REFERENCES	recipe_cards(id)		
        ON DELETE CASCADE			
);	


CREATE TABLE	recipe_modal	(	-- remodal_id
    id 	SERIAL	PRIMARY KEY,		
    recardo_id		INT		NOT NULL,		
    highlight_1		TEXT,		
    highlight_2		TEXT,		
    highlight_3		TEXT,		
    nufa_id			INT	,		
    CONSTRAINT	fk_modal_recipe_card_id			
        FOREIGN KEY	(recardo_id)		
        REFERENCES	recipe_cards(id)		
        ON DELETE CASCADE,			
    CONSTRAINT	fk_modal_nutrition_facts_id			
        FOREIGN KEY	(nufa_id)		
        REFERENCES	nutrition_facts(id)		
        ON DELETE CASCADE			
);


-- (1) "Child" tables:

CREATE TABLE	mp_contents	(	-- mpc_id
    id 			SERIAL	PRIMARY KEY,		
    wmp_id		INT		NOT NULL,		
    day_num		INT 	NOT NULL,		
        CHECK (day_num BETWEEN 1 AND 7),			
    meal_time   VARCHAR(20) 	NOT NULL, 		
    recardo_id 	INT 	NULL,		
    notes 		TEXT	NULL,		
    CONSTRAINT	fk_mpc_week_mp_id			
        FOREIGN KEY	(wmp_id)		
        REFERENCES week_mp(id)			
        ON DELETE CASCADE, 			
    CONSTRAINT	fk_mpc_recipe_cards_id			
        FOREIGN KEY	(recardo_id)		
        REFERENCES recipe_cards(id) 			
        ON DELETE CASCADE			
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


CREATE TABLE	ingredients	(	-- ingr_id
    id 					SERIAL	PRIMARY KEY,		
    recardo_id 			INT 	NOT NULL,	
    dir_id				INT 	NULL,	
    recipe_component	TEXT	NULL,		
    ingr_quantity		INT		NOT NULL,		
    u_id				INT		NOT NULL,	
    ingr_name			TEXT	NOT NULL,		
    prep_note			TEXT	NULL,		
    CONSTRAINT	fk_ingr_unit_types_id			
        FOREIGN KEY (u_id)			
        REFERENCES unit_types(id),			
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
    id			SERIAL	PRIMARY KEY, 
    p_id 		INT		NOT NULL,		
    g_quantity	INT		NOT NULL,		
    gcat_id     INT		NOT NULL,
    u_id		INT		NOT NULL,
    g_name		TEXT	NOT NULL,		
    notes		TEXT	NULL,		
    recardo_id 	INT 	NULL, 
    CONSTRAINT fk_gl_pics_id
        FOREIGN KEY (p_id)
        REFERENCES pics(id),
    CONSTRAINT	fk_gl_grocery_categories_id
        FOREIGN KEY (gcat_id)
        REFERENCES grocery_categories(id),
    CONSTRAINT	fk_gl_unit_types_id			
        FOREIGN KEY (u_id)			
        REFERENCES unit_types(id),			
    CONSTRAINT	fk_gl_recipe_cards_id			
        FOREIGN KEY (recardo_id)
        REFERENCES recipe_cards(id)
        ON DELETE SET NULL
);





















-- I need a place to store my PR links so I can find them later. This is the first table I made for this project, so i think this is a good place to put them. Hopefully this is far enough down that it won't be in the way of anything else.
-- PR 1: https://github.com/UTT-Connole/SD-6310-2025-Summer/pull/125#issue-3125870140
-- PR 2: https://github.com/UTT-Connole/SD-6310-2025-Summer/pull/139#issue-3131587407 
-- PR 3: https://github.com/UTT-Connole/SD-6310-2025-Summer/pull/143#issue-3132129179 







-- source for conversions:
-- https://www.webstaurantstore.com/guide/582/measurements-and-conversions-guide.html?srsltid=AfmBOopyCoOSsDcUQrudG9i5KdrqK6cRX_qThf1R9Dl3RsH2XFQTixpJ 