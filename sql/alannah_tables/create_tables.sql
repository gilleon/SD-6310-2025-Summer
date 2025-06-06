
-- 1) "Child” tables:

DROP TABLE IF EXISTS grocery_list;     -- grocery_list → grocery_categories, unit_types, pics
DROP TABLE IF EXISTS ingredients;      -- ingredients → recipes, unit_types, pics
DROP TABLE IF EXISTS directions;       -- directions → recipes
DROP TABLE IF EXISTS mp_contents;      -- mp_contents → week_mp, recipes
DROP TABLE IF EXISTS week_mp;          -- week_mp → mp_contents

-- 2) "Middle” tables:

DROP TABLE IF EXISTS nutrition_facts;  -- nutrition_facts → recipes 
DROP TABLE IF EXISTS recipe_modal;     -- recipes → recipe_cards, // highlights, author, etc.
DROP TABLE IF EXISTS recipe_cards;     -- recipes → recipe_categories, pics

-- 3) Lookup/reference tables: no FKs


DROP TABLE IF EXISTS recipe_categories;
DROP TABLE IF EXISTS grocery_categories;
DROP TABLE IF EXISTS unit_types;
DROP TABLE IF EXISTS pics;