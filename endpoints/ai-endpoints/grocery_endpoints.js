

// ai-endpoints/grocery_endpoints.js

import fs from 'fs';
import path from 'path';


function loadSql(name) {
    return fs.readFileSync(path.join('sql', 'alannah_tables', "1", 'my_queries', name), 'utf8');
}


export default function groceryRouter(app, db) {

    console.log('Registering grocery endpoints…');

    // quick test:
    app.get('/api/groceries/_health', (req, res) => {
        res.json({ ok: true });
    });

    // GET ===================================================================================================================

    // list all groceries ––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    app.get("/api/groceries", async (req, res) => {
        console.log("Fetching grocery list...");
        try {
            const sql = loadSql("grocery_list.sql");
            const list = await db.any(sql);
            res.json(list);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // single grocery item by ID ––––––––––––––––––––––––––––––––––––––––––––––––––– in what scenario would this be used? 
    app.get("/api/groceries/:id", async (req, res) => {
        try {
            const sql = loadSql("grocery_list.sql") + " WHERE id=$1";
            const item = await db.oneOrNone(sql, [req.params.id]);
            if (!item) return res.status(404).json({ error: "Not found" });
            res.json(item);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // POST ==================================================================================================================

    // new grocery_category ––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    app.post("/api/grocery_categories", async (req, res) => {
        try {
            const { cat_name, cat_order } = req.body;
            const newcat_id = await db.one(
                `INSERT INTO grocery_categories(cat_name, cat_order)  
                VALUES($1,$2) RETURNING id`,
                [cat_name, cat_order]
            );
            res.status(201).json(newcat_id);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    // new grocery item ––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    app.post("/api/groceries", async (req, res) => {
        try {
            const { p_id, g_quantity, gcat_id, u_id, g_name, notes, recardo_id } = req.body;
            const newG = await db.one(
                `INSERT INTO grocery_list(p_id, g_quantity, gcat_id, u_id, g_name, notes, recardo_id)
                VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING id`,
                [p_id, g_quantity, gcat_id, u_id, g_name, notes, recardo_id]
            );
            res.status(201).json(newG);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    // PUT ===================================================================================================================

    // fully replace grocery category ––––––––––––––––––––––––––––––––––––––––––––––––––
    app.put("/api/grocery_categories/:id", async (req, res) => {
        try {
            const { cat_name, cat_order } = req.body;
            const result = await db.result(
                `UPDATE grocery_categories
                    SET cat_name=$1, cat_order=$2
                WHERE id=$3`,
                [cat_name, cat_order, req.params.id]
            );
            if (result.rowCount === 0) return res.status(404).json({ error: "Not found" });
            res.json({ updated: result.rowCount });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    // fully replace grocery item –––––––––––––––––––––––––––––––––––––––––––––––––––––– 
    app.put("/api/groceries/:id", async (req, res) => {
        try {
            const { p_id, g_quantity, gcat_id, u_id, g_name, notes, recardo_id } = req.body;
            const result = await db.result(
                `UPDATE grocery_list
                    SET p_id=$1, g_quantity=$2, gcat_id=$3, u_id=$4, g_name=$5, notes=$6, recardo_id=$7
                WHERE id=$8`,
                [p_id, g_quantity, gcat_id, u_id, g_name, notes, recardo_id, req.params.id]
            );
            if (result.rowCount === 0) return res.status(404).json({ error: "Not found" });
            res.json({ updated: result.rowCount });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    // PATCH =================================================================================================================

    // partially update grocery category ––––––––––––––––––––––––––––––––––––––––––––––––––– still not sure how this works, need to comment each line
    app.patch("/api/grocery_categories/:id", async (req, res) => {
        try {
            const keys = Object.keys(req.body);
            const vals = Object.values(req.body);
            const sets = keys.map((k, i) => `${k}=$${i + 1}`).join(", ");
            const sql = `UPDATE grocery_categories SET ${sets} WHERE id=$${keys.length + 1}`;
            const result = await db.result(sql, [...vals, req.params.id]);
            if (result.rowCount === 0) return res.status(404).json({ error: "Not found" });
            res.json({ updated: result.rowCount });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    // partially update grocery item ––––––––––––––––––––––––––––––––––––––––––––––––––––––– still not sure how this works, need to comment each line
    app.patch("/api/groceries/:id", async (req, res) => {
        try {
            const keys = Object.keys(req.body);
            const vals = Object.values(req.body);
            const sets = keys.map((k, i) => `${k}=$${i + 1}`).join(", ");
            const sql = `UPDATE grocery_list SET ${sets} WHERE id=$${keys.length + 1}`;
            const result = await db.result(sql, [...vals, req.params.id]);
            if (result.rowCount === 0) return res.status(404).json({ error: "Not found" });
            res.json({ updated: result.rowCount });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    // DELETE ================================================================================================================

    // delete grocery category –––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    app.delete("/api/grocery_categories/:id", async (req, res) => {
        try {
            const result = await db.result(`DELETE FROM grocery_categories WHERE id=$1`, [req.params.id]);
            if (result.rowCount === 0) return res.status(404).json({ error: "Not Found" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // delete grocery item ––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––
    app.delete("/api/groceries/:id", async (req, res) => {
        try {
            const result = await db.result(`DELETE FROM grocery_list WHERE id=$1`, [req.params.id]);
            if (result.rowCount === 0) return res.status(404).json({ error: "Not found" });
            res.json({ deleted: result.rowCount });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });
}