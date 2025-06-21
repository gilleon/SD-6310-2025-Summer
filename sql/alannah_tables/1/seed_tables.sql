
-- Parents:

INSERT INTO	pics (								
	pic_name, pic_address	) VALUES						
(	'meal',			'../photos/default_dinner.png'	),		-- 1					
(	'recipe',		'../photos/default_recipe.png'	),		-- 2					
(	'ingredient',	'../photos/default_ingredient.png'	);	-- 3					

INSERT INTO	unit_types (								
	unit_name, unit_next, unit_prev, unit_mod_next, unit_mod_prev, umn_convert, ump_convert	) VALUES	
(	'Tablespoon',	'1/4 Cup',	'Teaspoon',		'multiply',	'divide',	4,	3	),	-- 1
(	'1/4 Cup',		'1/2 Cup',	'Tablespoon',	'multiply',	'divide',	2,	4	),	-- 2
(	'1/2 Cup',		'Cup',		'1/4 Cup',		'multiply',	'divide',	2,	2	);	-- 3

INSERT INTO grocery_categories (cat_name, cat_order) VALUES
  ('produce', 3),   -- 1
  ('bakery',  2),   -- 2
  ('dairy', 1),   -- 3
  ('meat', 4),   -- 4
  ('seafood', 5); -- 5


INSERT INTO	recipe_categories (								
	recat_name, recat_description	) VALUES						
  ('dessert',   'sweet treats'),        -- 1
  ('main dish', 'entrees and mains'),   -- 2
  ('salad',     'fresh greens');        -- 3				

INSERT INTO week_mp (week_start_date, notes) VALUES
  ('2026-08-01', 'in-laws over'), 	-- 1
  ('2026-09-01', ''),               -- 2
  ('2026-10-01', '');               -- 3


-- Middles:

INSERT INTO	recipe_cards (								
	recipe_name, recat_id, p_id	) VALUES					
(	'Tuxedo Cake',			3,	2	),	-- 1				
(	'Caesar Salad',			1,	2	),	-- 2				
(	'Lemon Slice Salmon',	2,	2	);	-- 3				

INSERT INTO	nutrition_facts (								
	recardo_id, nu_carbs, nu_fats, nu_proteins, nu_calories	) VALUES			
(	1,	50,	20,	30,	600	),	-- 1		
(	2,	20,	40,	40,	125	),	-- 2		
(	3,	15,	30,	55,	80	);	-- 3		

INSERT INTO	recipe_modal (								
	recardo_id, highlight_1, highlight_2, highlight_3, nufa_id	) VALUES			
(	1,	'350ºF',	'10 minutes',	'purchase @ Costco',				1	),	-- 1		
(	2,	'need caesar dressing',	NULL,	NULL,							2	),	-- 2		
(	3,	'marinate 20 minutes',	'fresh lemon',	'350ºF, 20 minutes',	3	);	-- 3		

-- Children:

INSERT INTO	mp_contents (								
	wmp_id, day_num, meal_time, recardo_id, notes	) VALUES			
(	1, 1, 'Breakfast', 1, 'it doesnt count if you run 3mi. @ 10m. pace'),		-- 1		
(	2, 2, 'Lunch',     2, 'rotisserie chicken in freeze, thaw last night'),		-- 2		
(	3, 3, 'Dinner',	   3, 'inlaws coming, thaw double!!!'	);					-- 3		

INSERT INTO	directions (								
	recardo_id, step_num, instruction	) VALUES					
(	1,	1,	'purchase @ costco :)'	),													-- 1				
(	2,	1,	'toss the greens, croutons, and chicken in a bowl with the dressing.'	),	-- 2				
(	2,	2,	'grate or chip a fresh block of parmesan'	),								-- 3				
(	2,	3,	'optional: garnish with a slice of lemon'	),								-- 4				
(	3,	1,	'combine marinade components by whisking to light froth.'	),				-- 5				
(	3,	2,	'place salmon in baking dish lined with foil'	),							-- 6				
(	3,	3,	'pour marinade over salmon, marinate 20 minutes.'	),						-- 7				
(	3,	4,	'bake @ 350ºF for about 20 minutes or until cooked through.'	);			-- 8				

INSERT INTO	ingredients (								
	recardo_id, dir_id, recipe_component, ingr_quantity, u_id, ingr_name, prep_note	) VALUES	
(	1,	1,	'tuxedo cake',	1,	3,	'tuxedo cake',	'remove packaging and place on cake tray. Bonus: smear chocolate frosting around the base for that authentic look.'	),	-- 1
(	2,	1,	'salad',	1,	3,	'romaine lettuce',	''	),	-- 2
(	2,	1,	'salad',	1,	2,	'croutons',			''	),	-- 3
(	2,	1,	'salad',	1,	2,	'grilled chicken',	''	),	-- 4
(	2,	1,	'salad',	1,	1,	'caesar dressing',	''	),	-- 5
(	2,	2,	'cheese',	1,	1,	'parmesan cheese, brick of',	'grate or chip per preference'	),	-- 6
(	3,	1,	'marinade',	1,	1,	'lemon juice',		''	),	-- 7
(	3,	1,	'marinade',	1,	1,	'minced garlic',	''	),	-- 8
(	3,	1,	'marinade',	4,	3,	'salmon',			''	),	-- 9
(	3,	2,	'garnish',	1,	1,	'fresh lemon',	'slice 1/4-inch thickness'	);	-- 10

INSERT INTO	grocery_list (								
	p_id, g_quantity, gcat_id, u_id, g_name, notes, recardo_id	) VALUES			
(	3,	1,	2,	3,	'tuxedo cake',					'',	3	),	-- 1		
(	3,	1,	1,	3,	'romaine lettuce',				'',	2	),	-- 2		
(	3,	1,	2,	2,	'croutons',						'',	2	),	-- 3		
(	3,	1,	3,	2,	'grilled chicken',				'',	2	),	-- 4		
(	3,	1,	2,	1,	'caesar dressing',				'',	2	),	-- 5		
(	3,	1,	3,	1,	'parmesan cheese, brick of',	'',	2	),	-- 6		
(	3,	1,	1,	1,	'lemon juice',					'',	3	),	-- 7		
(	3,	1,	1,	1,	'minced garlic',				'',	3	),	-- 8		
(	3,	4,	3,	3,	'salmon',						'',	3	),	-- 9		
(	3,	1,	1,	1,	'fresh lemon',					'',	3	),	-- 10		
(	3,	1,	3,	3,	'string cheese, mozzarella',	'',	NULL);	-- 11