

DROP TABLE IF EXISTS grocery_list;     -- grocery_list → grocery_categories, unit_types, pics
DROP TABLE IF EXISTS ingredients;      -- ingredients → recipes, unit_types, pics
DROP TABLE IF EXISTS directions;       -- directions → recipes
DROP TABLE IF EXISTS mp_contents;      -- mp_contents → week_mp, recipes
DROP TABLE IF EXISTS week_mp;          -- week_mp → mp_contents

-- 2) "Middle” tables (referenced by recipes or that nutrition_facts reference):

DROP TABLE IF EXISTS nutrition_facts;  -- nutrition_facts → recipes 
DROP TABLE IF EXISTS recipes;          -- recipes → recipe_cards, recipe_categories, nutrition_facts

-- 3) Lookup/reference tables: no FKs

DROP TABLE IF EXISTS pics;
DROP TABLE IF EXISTS recipe_cards;
DROP TABLE IF EXISTS recipe_categories;
DROP TABLE IF EXISTS grocery_categories;
DROP TABLE IF EXISTS unit_types;
