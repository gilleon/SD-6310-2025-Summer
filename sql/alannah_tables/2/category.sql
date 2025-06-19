

CREATE TABLE	category (	
	id	SERIAL PRIMARY KEY,
	name 	TEXT NOT NULL,
	type	TEXT NOT NULL
);		

-- ('', ''),

INSERT INTO category ( name, type) VALUES
('Produce', 'grocery'),						-- 1
('Bakery', 'grocery'),						-- 2
('Meat and Seafood', 'grocery'),			-- 3
('Deli', 'grocery'),						-- 4
('Dairy and Refrigerated', 'grocery'),		-- 5
('Frozen Foods', 'grocery'),				-- 6
('Dry Goods / Pantry', 'grocery'),			-- 7
('Beverages', 'grocery'),					-- 8
('Household Items', 'grocery'),				-- 9
('International Foods', 'grocery'),			-- 10
('Pharmacy', 'grocery'),					-- 11
('Floral', 'grocery'),						-- 12
('Pet Supplies', 'grocery'),				-- 13
-- ---------------------------------------------------
('Breakfast / Brunch', 'recipe'),			-- 14
('Sandwiches', 'recipe'),					-- 15
('Chicken', 'recipe'),						-- 16
('Beef', 'recipe'),							-- 17
('Pork', 'recipe'),							-- 18
('Seafood', 'recipe'),						-- 19
('Soup', 'recipe'),							-- 20
('Stew', 'recipe'),							-- 21
('Casseroles', 'recipe'),					-- 22
('Vegetables', 'recipe'),					-- 23
('Smoker', 'recipe'),						-- 24
('One Dish', 'recipe'),						-- 25
('Salads', 'recipe'),						-- 26
('Flat Bread', 'recipe'),					-- 27
('Bread', 'recipe'),						-- 28
('Sauces', 'recipe'),						-- 29
('Asian', 'recipe'),						-- 30
('Mexican', 'recipe'),						-- 31
('Condiments', 'recipe'),					-- 32
('Seasonings', 'recipe'),					-- 33
('Party Drinks', 'recipe'),					-- 34
('Rolls', 'recipe'),						-- 35
('Cookies', 'recipe'),						-- 36
('Cakes', 'recipe'),						-- 37
('Tarts', 'recipe'),						-- 38
('Pies', 'recipe'),							-- 39
('Taffy', 'recipe'),						-- 40
('Chocolate', 'recipe'),					-- 41
('Pastry', 'recipe'),						-- 42
('Gluten Free', 'recipe'),					-- 43
('Dairy Free', 'recipe'),					-- 44
('Vegan', 'recipe'),						-- 45
('Egg Free', 'recipe'),						-- 46
('Non-edible', 'recipe')					-- 47
('', 'recipe');								-- 48
