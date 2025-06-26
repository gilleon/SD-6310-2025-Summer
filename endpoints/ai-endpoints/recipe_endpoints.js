

// ai-endpoints/recipe_endpoints.js

import fs from 'fs';
import path from 'path';


function loadSql(name) {
    return fs.readFileSync(path.join('sql', 'alannah_tables', 'my_queries', name), 'utf8');
}


export default function recipeRouter(app, db) {

    console.log('Registering recipe endpoints…');

    // quick test:
    app.get('/api/recipe/_health', (req, res) => {
        res.json({ ok: true });
    });

    // GET ===================================================================================================================

    // catalog ––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    app.get('/api/recipes', async (req, res) => {
        try {
            const sql = loadSql('recipe_catalog.sql');
            const recipes = await db.any(sql);
            res.json(recipes);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // modal ––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    app.get('/api/recipes/:id/modal', async (req, res) => {
        try {
            const sql = loadSql('recipe_modal.sql')
                .replace(/:rcid/g, '$1');
            const row = await db.oneOrNone(sql, [req.params.id]);
            if (!row) return res.status(404).json({ error: "Not Found" });
            res.json(row);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // ingredients ––––––––––––––––––––––––––––––––––––––––––––––––––––––
    app.get('/api/recipes/:id/ingredients', async (req, res) => {
        try {
            const sql = loadSql('r_ingredients.sql').replace(/:rcid/g, "$1");
            const items = await db.any(sql, [req.params.id]);
            res.json(items);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // directions –––––––––––––––––––––––––––––––––––––––––––––––––––––––
    app.get('/api/recipes/:id/directions', async (req, res) => {
        try {
            const sql = loadSql('r_directions.sql').replace(/:rcid/g, "$1");
            const steps = await db.any(sql, [req.params.id]);
            res.json(steps);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // POST ==================================================================================================================

    // new recipe_category ––––––––––––––––––––––––––––––––––––––––––––––––
    app.post("/api/recipe_categories", async (req, res) => {
        try {
            const { recat_name, recat_order } = req.body;
            const newRecat = await db.one(
                `INSERT INTO recipe_categories(recat_name, recat_order)
                VALUES($1, $2) RETURNING id`,
                [recat_name, recat_order]
            );
            res.status(201).json(newRecat);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    // new recipe_card ––––––––––––––––––––––––––––––––––––––––––––––––––––
    app.post("/api/recipes", async (req, res) => {
        try {
            const { recipe_name, recat_id, p_id } = req.body;
            const newRc = await db.one(
                `INSERT INTO recipe_cards(recipe_name, recat_id, p_id)
                VALUES($1,$2,$3) RETURNING id`,
                [recipe_name, recat_id, p_id]
            );
            res.status(201).json(newRc);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    // PUT ===================================================================================================================

    // fully replace recipe_category ––––––––––––––––––––––––––––––––––––––
    app.put("/api/recipe_categories/:id", async (req, res) => {
        try {
            const { recat_name, recat_order } = req.body;
            const updated = await db.result(
                `UPDATE recipe_categories
                    SET recat_name=$1, recat_order=$2
                WHERE id=$3`,
                [recat_name, recat_order, req.params.id]
            );
            if (updated.rowCount === 0) return res.status(404).json({ error: "Not found" });
            res.json({ updated: updated.rowCount });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    // fully replace recipe_card ––––––––––––––––––––––––––––––––––––––––––
    app.put("/api/recipes/:id", async (req, res) => {
        try {
            const { recipe_name, recat_id, p_id } = req.body;
            const updated = await db.result(
                `UPDATE recipe_cards
                    SET recipe_name=$1, recat_id=$2, p_id=$3
                WHERE id=$4`,
                [recipe_name, recat_id, p_id, req.params.id]
            );
            if (updated.rowCount === 0) return res.status(404).json({ error: "Not found" });
            res.json({ updated: updated.rowCount });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    // PATCH =================================================================================================================

    // partially update recipe_category ––––––––––––––––––––––––––––––––––– comment each line function. not 100% sure i understand this
    app.patch("/api/recipe_categories/:id", async (req, res) => {
        try {
            const keys = Object.keys(req.body);
            const vals = Object.values(req.body);
            const sets = keys.map((k, i) => `${k}=$${i + 1}`).join(", ");
            const sql = `UPDATE recipe_categories SET ${sets} WHERE id=$${keys.length + 1}`;
            const result = await db.result(sql, [...vals, req.params.id]);
            if (result.rowCount === 0) return res.status(404).json({ error: "Not found" });
            res.json({ updated: result.rowCount });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    // partially update recipe_card ––––––––––––––––––––––––––––––––––––––– comment each line function. not 100% sure i understand this
    app.patch("/api/recipes/:id", async (req, res) => {
        try {
            const keys = Object.keys(req.body);
            const vals = Object.values(req.body);
            const sets = keys.map((k, i) => `${k}=$${i + 1}`).join(", ");
            const sql = `UPDATE recipe_cards SET ${sets} WHERE id=$${keys.length + 1}`;
            const result = await db.result(sql, [...vals, req.params.id]);
            if (result.rowCount === 0) return res.status(404).json({ error: "Not found" });
            res.json({ updated: result.rowCount });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    // DELETE ================================================================================================================

    // delete recipe_category –––––––––––––––––––––––––––––––––––––––––––––
    app.delete("/api/recipe_categories/:id", async (req, res) =>{
        try {
            const result = await db.result(`DELETE FROM recipe_categories WHERE id=$1`, [req.params.id]);
            if (result.rowCount === 0) return res.status(404).json({ error: "Not Found" });
            res.json({ deleted: result.rowCount });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // delete recipe_card –––––––––––––––––––––––––––––––––––––––––––––––––
    app.delete("/api/recipes/:id", async (req, res) => {
        try {
            const result = await db.result(`DELETE FROM recipe_cards WHERE id=$1`, [req.params.id]);
            if (result.rowCount === 0) return res.status(404).json({ error: "Not Found" });
            res.json({ deleted: result.rowCount });
        } catch (err) {
            res.status(500).json({ error:err.message });
        }
    });
}
