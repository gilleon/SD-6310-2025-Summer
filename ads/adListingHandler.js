export const handleGetListings = async (db, req, res) => {
  try {
    const { business_id, search } = req.query;

    let baseQuery = `SELECT * FROM ad_listings`;
    let conditions = [];
    let values = [];

    if (business_id) {
      conditions.push(`business_id = $${values.length + 1}`);
      values.push(business_id);
    }

    if (search) {
      conditions.push(`(
        description ILIKE $${values.length + 1}
        OR category ILIKE $${values.length + 1}
      )`);
      values.push(`%${search}%`);
    }

    if (conditions.length > 0) {
      baseQuery += ` WHERE ` + conditions.join(' AND ');
    }

    const listings = await db.any(baseQuery, values);

    res.json(listings);
  } catch (err) {
    console.error('ad-listings error:', err);
    res.status(500).json({ error: err.message });
  }
};
  
  export const handleGetListing = async (db, req, res) => {
    const { id } = req.params;
    try {
      const listing = await db.oneOrNone('SELECT * FROM ad_listings WHERE id = $1', [id]);
      if (!listing) return res.status(404).json({ error: 'Listing not found' });
      res.json(listing);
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
      zip
    } = req.body;
  
    try {
      const listing = await db.one(
        `INSERT INTO ad_listings (
          business_id, title, service, description, price, discount,
          category, city, state, zip
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10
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
          zip
        ]
      );
      console.log('ad-listing created:', listing);
      res.status(201).json(listing);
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
      zip
    } = req.body;
  
    try {
      const listing = await db.oneOrNone(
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
          zip = $10
        WHERE id = $11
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
          id
        ]
      );
      if (!listing) return res.status(404).json({ error: 'Listing not found' });
      console.log('ad-listing updated:', listing);
      res.json(listing);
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
      const listing = await db.oneOrNone(
        `UPDATE ad_listings SET ${setQuery} WHERE id = $${fields.length + 1} RETURNING *`,
        [...values, id]
      );
      if (!listing) return res.status(404).json({ error: 'Listing not found' });
      console.log('ad-listing patched:', listing);
      res.json(listing);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  export const handleDeleteListing = async (db, req, res) => {
    const { id } = req.params;
    try {
      const result = await db.result('DELETE FROM ad_listings WHERE id = $1', [id]);
      if (result.rowCount === 0) return res.status(404).json({ error: 'Listing not found' });
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
