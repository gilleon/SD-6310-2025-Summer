import fs from 'fs';
import path from 'path';
import cors from "cors";

const corsOptions = {
  origin: "fridge-git-main-lanaivies-projects.vercel.app", // ← Replace with your real Vercel domain
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
};

app.use(cors(corsOptions));



function loadSql(name) {
    return fs.readFileSync(path.join('sql', 'alannah_tables', '2', 'queries', name), 'utf8');
}

export default function fridgeRouter(app, db) {
    console.log("Registering fridge endpoints...");

    // quick test:
    app.get("/api/fridge/_health", (req, res) => {
        res.json({ ok: true });
    });

    // CATEGORIES, MEALS, UNITS, & PHOTOS ENDPOINTS =========================================

    // GET all categories
    app.get("/api/fridge/categories", async (req, res) => {
        try {
            console.log("Fetching all categories...");
            const sql = loadSql("get-categories.sql");
            const categories = await db.any(sql);
            res.json(categories);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });
    // GET category by id
    app.get("/api/fridge/categories/:id", async (req, res) => {
        try {
            console.log(`Fetching category with id ${req.params.id}...`);
            const sql = loadSql("get-category-by-id.sql").replace(/:id/g, "$1");
            const category = await db.oneOrNone(sql, [req.params.id]);
            if (!category) return res.status(404).json({ error: "Not Found" });
            res.json(category);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // GET all meals
    app.get("/api/fridge/meals", async (req, res) => {
        try {
            console.log("Fetching all meals...");
            const sql = loadSql("get-meals-all.sql");
            const meals = await db.any(sql);
            res.json(meals);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // GET meal by id
    app.get("/api/fridge/meals/:id", async (req, res) => {
        try {
            console.log(`Fetching meal with id ${req.params.id}...`);
            const sql = loadSql("get-meal-by-id.sql").replace(/:id/g, "$1");
            const meal = await db.oneOrNone(sql, [req.params.id]);
            if (!meal) return res.status(404).json({ error: "Not Found" });
            res.json(meal);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // GET all units
    app.get("/api/fridge/units", async (req, res) => {
        try {
            console.log("Fetching all units...");
            const sql = loadSql("get-units.sql");
            const units = await db.any(sql);
            res.json(units);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // GET all photos
    app.get("/api/fridge/photos", async (req, res) => {
        try {
            console.log("Fetching all photos...");
            const sql = loadSql("get-photos.sql");
            const photos = await db.any(sql);
            res.json(photos);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // GET all week-days
    app.get("/api/fridge/week-days", async (req, res) => {
        try {
            console.log("Fetching all week days...");
            const sql = loadSql("get-week-days.sql");
            const weekDays = await db.any(sql);
            res.json(weekDays);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // RECIPE ENDPOINTS =========================================

    // GET all recipes in fridge
    app.get("/api/fridge/recipes", async (req, res) => {
        try {
            console.log("Fetching all recipes...");
            const sql = loadSql("get-recipes-all.sql");
            const recipes = await db.any(sql);
            res.json(recipes);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // GET recipe by category_id
    app.get("/api/fridge/recipes/category/:category_id", async (req, res) => {
        try {
            console.log(`Fetching recipes for category_id ${req.params.category_id}...`);
            const sql = loadSql("get-recipes-by-category.sql").replace(/:category_id/g, "$1");
            const recipes = await db.any(sql, [req.params.category_id]);
            res.json(recipes);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // GET recipe by id
    app.get("/api/fridge/recipes/:id", async (req, res) => {
        try {
            console.log(`Fetching recipe with id ${req.params.id}...`);
            const sql = loadSql("get-recipe-by-id.sql").replace(/:id/g, "$1");
            const recipe = await db.oneOrNone(sql, [req.params.id]);
            if (!recipe) return res.status(404).json({ error: "Not Found" });
            res.json(recipe);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // GET ingredients for a recipe
    app.get("/api/fridge/recipes/:id/ingredients", async (req, res) => {
        try {
            console.log(`Fetching ingredients for recipe id ${req.params.id}...`);
            const sql = loadSql("get-ingredients-by-recipe-id.sql").replace(/:id/g, "$1");
            const ingredients = await db.any(sql, [req.params.id]);
            res.json(ingredients);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // GET directions for a recipe
    app.get("/api/fridge/recipes/:id/directions", async (req, res) => {
        try {
            console.log(`Fetching directions for recipe id ${req.params.id}...`);
            const sql = loadSql("get-directions-by-recipe-id.sql").replace(/:id/g, "$1");
            const directions = await db.any(sql, [req.params.id]);
            res.json(directions);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // POST new recipe ( ingredients, directions, highlights, nutrition )
    app.post("/api/fridge/recipes", async (req, res) => {
        try {
            console.log("Inserting new recipe...");
            const insertSql = loadSql("insert-recipe.sql");
            const result = await db.one(insertSql, {
                name: req.body.name,
                photo: req.body.photo,
                category_id: req.body.category_id,
            });
            const getByIdSql = loadSql("get-recipe-by-id.sql").replace(/:id/g, "$1");
            const newRecipe = await db.one(getByIdSql, [result.id]);
            res.status(201).json(newRecipe);

            // Insert highlights, nutrition, ingredients, and directions

            const sqlHighlights = loadSql("insert-highlights.sql");
            const highlights = req.body.highlights || [];
            for (const highlight of highlights) {
                await db.none(sqlHighlights, {
                    recipe_id: result.id,
                    text: highlight.text,
                });
            }

            const sqlNutrition = loadSql("insert-nutrition.sql");
            const nutrition = req.body.nutrition || {};
            await db.none(sqlNutrition, {
                recipe_id: result.id,
                calories: nutrition.calories || null,
                protein: nutrition.protein || null,
                fat: nutrition.fat || null,
                carbs: nutrition.carbs || null,
            });

            const sqlIngredients = loadSql("insert-ingredients.sql");
            const ingredients = req.body.ingredients || [];
            for (const ingredient of ingredients) {
                await db.none(sqlIngredients, {
                    recipe_id: result.id,
                    name: ingredient.name,
                    quantity: ingredient.quantity,
                    unit: ingredient.unit,
                });
            }

            const sqlDirections = loadSql("insert-directions.sql");
            const directions = req.body.directions || [];
            for (const direction of directions) {
                await db.none(sqlDirections, {
                    recipe_id: result.id,
                    step: direction.step,
                });
            }
        } catch (err) {
            console.error("Error inserting recipe:", err);
            res.status(500).json({ error: err.message });
        }
    });

    // PUT update recipe by id
    app.put("/api/fridge/recipes/:id", async (req, res) => {
        try {
            console.log(`Updating recipe with id ${req.params.id}...`);
            const updateSql = loadSql("update-recipe.sql").replace(/:id/g, "$1");
            const result = await db.none(updateSql, {
                id: req.params.id,
                name: req.body.name,
                photo: req.body.photo,
                category_id: req.body.category_id,
            });
            if (result.rowCount === 0) return res.status(404).json({ error: "Not Found" });
            res.json({ message: "Recipe updated successfully" });

            // update highlights, nutrition, ingredients, and directions

            const sqlHighlights = loadSql("update-highlights.sql");
            const highlights = req.body.highlights || [];
            for (const highlight of highlights) {
                await db.none(sqlHighlights, {
                    recipe_id: req.params.id,
                    text: highlight.text,
                });
            }

            const sqlNutrition = loadSql("update-nutrition.sql");
            const nutrition = req.body.nutrition || {};
            await db.none(sqlNutrition, {
                recipe_id: req.params.id,
                calories: nutrition.calories || null,
                protein: nutrition.protein || null,
                fat: nutrition.fat || null,
                carbs: nutrition.carbs || null,
            });

            const sqlIngredients = loadSql("update-ingredients.sql");
            const ingredients = req.body.ingredients || [];
            for (const ingredient of ingredients) {
                await db.none(sqlIngredients, {
                    recipe_id: req.params.id,
                    name: ingredient.name,
                    quantity: ingredient.quantity,
                    unit: ingredient.unit,
                });
            }
            const sqlDirections = loadSql("update-directions.sql");
            const directions = req.body.directions || [];
            for (const direction of directions) {
                await db.none(sqlDirections, {
                    recipe_id: req.params.id,
                    step: direction.step,
                });
            }
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // DELETE recipe by id
    app.delete("/api/fridge/recipes/:id", async (req, res) => {
        try {
            console.log(`Deleting recipe with id ${req.params.id}...`);
            const deleteSql = loadSql("delete-recipe.sql").replace(/:id/g, "$1");
            const result = await db.result(deleteSql, [req.params.id]);
            if (result.rowCount === 0) return res.status(404).json({ error: "Not Found" });
            res.json({ message: "Recipe deleted successfully" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // ENDPOINTS FOR WEEKLY MEAL PLANNING =========================================

    // GET weekly meal plan
    app.get("/api/fridge/meal-plan", async (req, res) => {
        try {
            console.log("Fetching weekly meal plan...");
            const sql = loadSql("get-meal-plan.sql");
            const mealPlan = await db.any(sql);
            res.json(mealPlan);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // POST new meal plan
    app.post("/api/fridge/meal-plan", async (req, res) => {
        try {
            console.log("Creating new meal plan...");
            const insertSql = loadSql("insert-meal-plan.sql");
            const result = await db.one(insertSql, {
                week_name: req.body.week_name,
                week_day: req.body.week_day,
                meal_id: req.body.meal_id,
                recipe_id: req.body.recipe_id || null,
                plan_note: req.body.plan_note || null,
            });
            res.status(201).json({ id: result.id, message: "Meal plan created successfully" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // PUT update meal plan by id
    app.put("/api/fridge/meal-plan/:id", async (req, res) => {
        try {
            console.log(`Updating meal plan with id ${req.params.id}...`);
            const updateSql = loadSql("update-meal-plan.sql").replace(/:id/g, "$1");
            const result = await db.none(updateSql, {
                id: req.params.id,
                week_name: req.body.week_name,
                week_day: req.body.week_day,
                meal_id: req.body.meal_id,
                recipe_id: req.body.recipe_id || null,
                plan_note: req.body.plan_note || null,
            });
            if (result.rowCount === 0) return res.status(404).json({ error: "Not Found" });
            res.json({ message: "Meal plan updated successfully" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });
    // DELETE meal plan by id
    app.delete("/api/fridge/meal-plan/:id", async (req, res) => {
        try {
            console.log(`Deleting meal plan with id ${req.params.id}...`);
            const deleteSql = loadSql("delete-meal-plan.sql").replace(/:id/g, "$1");
            const result = await db.result(deleteSql, [req.params.id]);
            if (result.rowCount === 0) return res.status(404).json({ error: "Not Found" });
            res.json({ message: "Meal plan deleted successfully" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // ENDPOINTS FOR GOROCERY LIST =========================================

    // GET grocery list
    app.get("/api/fridge/grocery-list", async (req, res) => {
        try {
            console.log("Fetching grocery list...");
            const sql = loadSql("get-grocery-list.sql");
            const groceryList = await db.any(sql);
            res.json(groceryList);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });
    // POST new grocery item
    // backend
    app.post("/api/fridge/grocery-list", async (req, res) => {
        try {
            console.log("Adding new grocery item...");
            const insertSql = loadSql("insert-grocery-item.sql");
            const result = await db.one(insertSql, [
                req.body.name,
                req.body.quantity,
                req.body.category_id,
                req.body.unit_id,
                req.body.notes || null,
                req.body.photo_id || null,
            ]);
            res.status(201).json({ id: result.id, message: "Grocery item added successfully" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });
    // GET grocery categories
    app.get("/api/fridge/grocery-categories", async (req, res) => {
        try {
            console.log("Fetching grocery categories...");
            const sql = loadSql("get-grocery-categories.sql");
            const categories = await db.any(sql);
            res.json(categories);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    //POST grocery list from meal plan

    // GET units
    app.get("/api/fridge/units", async (req, res) => {
        try {
            console.log("Fetching units...");
            const sql = loadSql("get-units.sql");
            const units = await db.any(sql);
            res.json(units);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });
}