export const handleGetUsers = async (db, req, res) => {
    try {
      const { rows } = await db.query('SELECT * FROM ad_users');
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  export const handleGetUser = async (db, req, res) => {
    try {
      const { id } = req.params;
      const { rows } = await db.query('SELECT * FROM ad_users WHERE id = $1', [id]);
      if (rows.length === 0) return res.status(404).json({ error: 'User not found' });
      res.json(rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  export const handlePostUser = async (db, req, res) => {
    const { name, email, role } = req.body;
    try {
      const { rows } = await db.query(
        `INSERT INTO ad_users (name, email, role)
         VALUES ($1, $2, $3) RETURNING *`,
        [name, email, role]
      );
      res.status(201).json(rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  export const handlePutUser = async (db, req, res) => {
    const { id } = req.params;
    const { name, email, role } = req.body;
    try {
      const { rows } = await db.query(
        `UPDATE ad_users SET name = $1, email = $2, role = $3
         WHERE id = $4 RETURNING *`,
        [name, email, role, id]
      );
      if (rows.length === 0) return res.status(404).json({ error: 'User not found' });
      res.json(rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  export const handlePatchUser = async (db, req, res) => {
    const { id } = req.params;
    const fields = Object.keys(req.body);
    const values = Object.values(req.body);
  
    const setQuery = fields.map((field, idx) => `${field} = $${idx + 1}`).join(', ');
  
    try {
      const { rows } = await db.query(
        `UPDATE ad_users SET ${setQuery} WHERE id = $${fields.length + 1} RETURNING *`,
        [...values, id]
      );
      if (rows.length === 0) return res.status(404).json({ error: 'User not found' });
      res.json(rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  export const handleDeleteUser = async (db, req, res) => {
    const { id } = req.params;
    try {
      const { rowCount } = await db.query('DELETE FROM ad_users WHERE id = $1', [id]);
      if (rowCount === 0) return res.status(404).json({ error: 'User not found' });
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  