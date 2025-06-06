
-- -- Has FKs
-- DROP TABLE IF EXISTS grocery_list; -- quantity, unit, item, grocery_category_id, icon/photo_id, note
-- DROP TABLE IF EXISTS nutrition_facts; -- idk what i wanna do with this yet. macros? just calories?... how would that work????
-- DROP TABLE IF EXISTS recipes; -- recipe_card_id, recipe_category_id, ingredient_list(sort by recipe_component & step_number), directions (sort by step_number), nutrition_facts, notes, ...
-- DROP TABLE IF EXISTS week_mp; -- references mp_contents to fill in one week's meal plan
-- DROP TABLE IF EXISTS ingredients; -- id, recipe_id, quantity, unit, item, recipe_component, step_number, preparation, note, icon/photo (?)
-- DROP TABLE IF EXISTS directions; -- id, recipe_id, step, content
-- DROP TABLE IF EXISTS mp_contents; -- id, day, meal, recipe_id / text, notes

-- -- No FKs
-- DROP TABLE IF EXISTS pics; -- id, location, type
-- DROP TABLE IF EXISTS recipe_categories; -- id, name
-- DROP TABLE IF EXISTS grocery_categories; -- id, name 
-- DROP TABLE IF EXISTS recipe_cards; -- id, name, photo, highlights, recipe_category
-- DROP TABLE IF EXISTS unit_types; -- id, name, abbreviation, previous_unit, next_unit, conversion_factor

-- 1) Child tables (ones that reference others):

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
