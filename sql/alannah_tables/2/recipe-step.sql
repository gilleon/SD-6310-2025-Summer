


CREATE TABLE	recipe_step (	
	id	SERIAL PRIMARY KEY,
	recipe_id	INT NOT NULL,
	step_no	INT NOT NULL,
	text	TEXT NOT NULL,
	timer_sec	INT
	FOREIGN KEY 	(recipe_id)
		REFERENCES recipe(id)
		ON DELETE CASCADE
);		

-- ( , , '', ),

INSERT INTO recipe_step ( recipe_id, order, step_no, timer_sec ) VALUES
( 1, 1, 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.', NULL),
( 1, 2, 'Lorem Ipsum has been the industry`s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.', NULL),
( 1, 3, 'It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.', 42),
( 1, 4, 'It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.', 20),
( 1, 5, 'Contrary to popular belief, Lorem Ipsum is not simply random text.', NULL),
-- 
( 2, 1, 'It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.', NULL),
( 2, 1, 'Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.', NULL),
( 2, 2, 'Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC.', NULL),
( 2, 3, 'This book is a treatise on the theory of ethics, very popular during the Renaissance.', 45),
( 2, 4, 'The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.', 10),
( 2, 5, 'The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested.', NULL),
( 2, 6, 'Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.', NULL),
-- 
( 3, 1, 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.', NULL),
( 3, 2, 'The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using "Content here, content here", making it look like readable English.', NULL),
( 3, 3, 'Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for "lorem ipsum" will uncover many web sites still in their infancy.', 5),
( 3, 4, 'Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).', NULL),
--
( 4, 1, 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don`t look even slightly believable.', 8),
( 4, 2, 'If you are going to use a passage of Lorem Ipsum, you need to be sure there isn`t anything embarrassing hidden in the middle of text.', NULL),
( 4, 3, 'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet.', 15),
( 4, 4, 'It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable.', NULL),
--
( 5, 1, 'The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.', NULL),
( 5, 2, 'The standard Lorem Ipsum passage, used since the 1500s', NULL),
( 5, 3, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', NULL),
( 5, 4, 'https://www.lipsum.com/', NULL);