


DROP TABLE IF EXISTS plan_item CASCADE;
DROP TABLE IF EXISTS recipe_ingredient CASCADE;
DROP TABLE IF EXISTS recipe_step CASCADE;
DROP TABLE IF EXISTS nutrition CASCADE;
DROP TABLE IF EXISTS recipe_highlight CASCADE;
DROP TABLE IF EXISTS recipe CASCADE;
DROP TABLE IF EXISTS category CASCADE;
DROP TABLE IF EXISTS unit CASCADE;
DROP TABLE IF EXISTS week_day CASCADE;
DROP TABLE IF EXISTS week CASCADE;
DROP TABLE IF EXISTS meal CASCADE;
DROP TABLE IF EXISTS photo CASCADE;

\i sql/alannah_tables/2/create-grocery_item.sql
\i sql/alannah_tables/2/create-plan-item.sql
\i sql/alannah_tables/2/create-recipe-ingredient.sql
\i sql/alannah_tables/2/create-recipe-step.sql
\i sql/alannah_tables/2/create-nutrition.sql
\i sql/alannah_tables/2/create-recipe-highlight.sql 
\i sql/alannah_tables/2/create-recipe.sql 
\i sql/alannah_tables/2/create-category.sql 
\i sql/alannah_tables/2/create-unit.sql 
\i sql/alannah_tables/2/create-week-day.sql 
\i sql/alannah_tables/2/create-week.sql
\i sql/alannah_tables/2/create-meal.sql
\i sql/alannah_tables/2/create-photo.sql

