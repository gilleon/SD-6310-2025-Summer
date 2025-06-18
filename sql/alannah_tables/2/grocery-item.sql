

CREATE TABLE grocery_item (
  id         SERIAL PRIMARY KEY,
  name       TEXT    NOT NULL,
  photo_id   INT     NOT NULL,
  cat_id     INT     ,
  unit_id    INT     ,
  qty        INT     NOT NULL    DEFAULT 1,
  purchased  BOOLEAN NOT NULL    DEFAULT FALSE,
  note       TEXT,
  FOREIGN KEY (photo_id)
    REFERENCES photo(id) 
    ON DELETE SET NULL
    ON UPDATE CASCADE,
  FOREIGN KEY (cat_id)
    REFERENCES category(id)     
    ON DELETE SET NULL,
  FOREIGN KEY (unit_id)
    REFERENCES unit(id)     
    ON DELETE SET NULL
);

INSERT INTO grocery_item (photo_id, name, cat_id, unit_id, qty, purchased, note) VALUES
  ( 2, 'Bananas',             1,    NULL, 6, FALSE, ''),             -- Produce
  ( 2, 'Whole Wheat Bread',   2,    NULL, 1, FALSE, ''),             -- Bakery
  ( 2, 'Chicken Breast',      3,    NULL, 2, FALSE, 'Skinless'),      -- Meat & Seafood
  ( 2, 'Cheddar Cheese',      5,    NULL, 1, FALSE, 'Block'),        -- Dairy & Refrigerated
  ( 2, 'Milk',                5,     2,   1, FALSE, '2% fat'),       -- Dairy & Refrigerated (unit_id=2 → cup)
  ( 2, 'Frozen Peas',         6,    NULL, 1, FALSE, ''),             -- Frozen Foods
  ( 2, 'Rice',                7,     3,   2, FALSE, 'Basmati'),      -- Dry Goods / Pantry (unit_id=3 → gram)
  ( 2, 'Orange Juice',        8,     2,   1, FALSE, 'No pulp'),      -- Beverages (unit_id=2 → cup)
  ( 2, 'Paper Towels',        9,    NULL, 2, FALSE, ''),             -- Household Items
  ( 2, 'Cat Food – Friskies', 13,   NULL, 1, FALSE, 'Indoor formula');-- Pet Supplies
