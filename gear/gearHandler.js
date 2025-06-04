const createGearHandlers = (db) => {
  const handleGetGear = async (req, res) => {
    const gear = await db.any('SELECT * FROM gear');
    res.status(200).json(gear);
  };

  const handleGetOneGear = async (req, res) => {
    const { id } = req.params;
    const gear = await db.any('SELECT * FROM gear WHERE id = $1',[id]);
    res.status(200).json(gear);
  };

  const handlePostGear = async (req, res) => {
    const { owner_id, title, description, price_per_day, city, state, zip } = req.body;
    const query = `
      INSERT INTO gear (owner_id, title, description, price_per_day, city, state, zip)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
    `;
    await db.any(query, [owner_id, title, description, price_per_day, city, state, zip]);
    res.status(201).json({ message: "Item added successfully" });
  };

  const handleDeleteGear = async (req, res) => {
  const { id } = req.params; 
  const query = `
    DELETE FROM gear
    WHERE id = $1
  `;

  try {
    await db.none(query, [id]); 
    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    console.error("Delete failed:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const handlePatchGear = async (req, res) => {
  const { id } = req.params;
  const { title, description, price_per_day } = req.body;

  const query = `
    UPDATE gear
    SET 
      title = COALESCE($1, title),
      description = COALESCE($2, description),
      price_per_day = COALESCE($3, price_per_day)
    WHERE id = $4
  `;

  try {
    await db.none(query, [title, description, price_per_day, id]);
    res.status(200).json({ message: "Gear updated successfully" });
  } catch (error) {
    console.error("Patch failed:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
const handlePutGear = async (req, res) => {
  const { id } = req.params;
  const {
    owner_id,
    title,
    description,
    price_per_day,
    city,
    state,
    zip,
  } = req.body;

  const query = `
    UPDATE gear
    SET
      owner_id = $1,
      title = $2,
      description = $3,
      price_per_day = $4,
      city = $5,
      state = $6,
      zip = $7
    WHERE id = $8
  `;

  try {
    await db.none(query, [
      owner_id,
      title,
      description,
      price_per_day,
      city,
      state,
      zip,
      id,
    ]);
    res.status(200).json({ message: "Gear updated successfully" });
  } catch (error) {
    console.error("PUT failed:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


  return {
    handleGetGear,
    handlePostGear,
    handleDeleteGear,
    handlePatchGear,
    handleGetOneGear,
    handlePutGear
  };
};

export default createGearHandlers;
