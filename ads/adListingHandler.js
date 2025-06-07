export const handleGetListings = async (db, req, res) => {
    try {
      const { rows } = await db.query('SELECT * FROM ad_listings');
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  export const handleGetListing = async (db, req, res) => {
    const { id } = req.params;
    try {
      const { rows } = await db.query('SELECT * FROM ad_listings WHERE id = $1', [id]);
      if (rows.length === 0) return res.status(404).json({ error: 'Listing not found' });
      res.json(rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  export const handlePostListing = async (db, req, res) => {
    const {
      business_id,
      title,
      service,
      description,
      price,
      discount,
      category,
      city,
      state,
      zip,
      is_active
    } = req.body;
  
    try {
      const { rows } = await db.query(
        `INSERT INTO ad_listings (
          business_id, title, service, description, price, discount,
          category, city, state, zip, is_active
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10, $11
        ) RETURNING *`,
        [
          business_id,
          title,
          service,
          description,
          price,
          discount,
          category,
          city,
          state,
          zip,
          is_active ?? true
        ]
      );
      res.status(201).json(rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  export const handlePutListing = async (db, req, res) => {
    const { id } = req.params;
    const {
      business_id,
      title,
      service,
      description,
      price,
      discount,
      category,
      city,
      state,
      zip,
      is_active
    } = req.body;
  
    try {
      const { rows } = await db.query(
        `UPDATE ad_listings SET
          business_id = $1,
          title = $2,
          service = $3,
          description = $4,
          price = $5,
          discount = $6,
          category = $7,
          city = $8,
          state = $9,
          zip = $10,
          is_active = $11
        WHERE id = $12
        RETURNING *`,
        [
          business_id,
          title,
          service,
          description,
          price,
          discount,
          category,
          city,
          state,
          zip,
          is_active,
          id
        ]
      );
      if (rows.length === 0) return res.status(404).json({ error: 'Listing not found' });
      res.json(rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  export const handlePatchListing = async (db, req, res) => {
    const { id } = req.params;
    const fields = Object.keys(req.body);
    const values = Object.values(req.body);
  
    if (fields.length === 0) return res.status(400).json({ error: 'No fields to update' });
  
    const setQuery = fields.map((field, idx) => `${field} = $${idx + 1}`).join(', ');
  
    try {
      const { rows } = await db.query(
        `UPDATE ad_listings SET ${setQuery} WHERE id = $${fields.length + 1} RETURNING *`,
        [...values, id]
      );
      if (rows.length === 0) return res.status(404).json({ error: 'Listing not found' });
      res.json(rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  export const handleDeleteListing = async (db, req, res) => {
    const { id } = req.params;
    try {
      const { rowCount } = await db.query('DELETE FROM ad_listings WHERE id = $1', [id]);
      if (rowCount === 0) return res.status(404).json({ error: 'Listing not found' });
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  