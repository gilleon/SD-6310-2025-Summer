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

//gearBookings
const handleGetGearBookings = async (req, res) => {
  const gear = await db.any('SELECT * FROM gearBookings')
  res.status(200).json(gear)
}

const handleGetOneGearBooking = async (req, res) => {
    const { id } = req.params;
    const gear = await db.any('SELECT * FROM gearBookings WHERE id = $1',[id]);
    res.status(200).json(gear);
  };

const handlePostGearBookings = async (req, res) => {
  const { gear_id, renter_id, start_date, end_date } = req.body;
  const status = 'pending'; // force status to pending

  console.log(gear_id, renter_id, start_date, end_date, status);

  const query = `
    INSERT INTO gearBookings (gear_id, renter_id, start_date, end_date, status)
    VALUES ($1, $2, $3, $4, $5)
  `;

  try {
    await db.any(query, [gear_id, renter_id, start_date, end_date, status]);

    res.status(201).json({
      message: "Booking added successfully",
    });
  } catch (error) {
    console.error('Error inserting booking:', error);
    res.status(500).json({ error: "Internal server error" });
  }
};


const handleDeleteGearBookings = async (req, res) => {
  const { id } = req.params; 
  const query = `
    DELETE FROM gearBookings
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

const handlePatchGearBookings = async (req, res) => {
  const { id } = req.params;
  const { renter_id, start_date, end_date, status } = req.body;

  const query = `
    UPDATE gearBookings
    SET 
      renter_id = COALESCE($1, renter_id),
      start_date = COALESCE($2, start_date),
      end_date = COALESCE($3, end_date),
      status = COALESCE($4, status)
    WHERE id = $5
  `;

  try {
    await db.none(query, [renter_id, start_date, end_date,status, id]);
    res.status(200).json({ message: "Gear booking updated successfully" });
  } catch (error) {
    console.error("Patch failed:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const handlePutGearBooking = async (req, res) => {
  const { id } = req.params;
  const {
    gear_id,
    renter_id,
    start_date,
    end_date,
    status
  } = req.body;

  const query = `
    UPDATE gearBookings
    SET
      gear_id = $1,
      renter_id= $2,
      start_date = $3,
      end_date = $4,
      status = $5
    WHERE id = $6
  `;

  try {
    await db.none(query, [
      gear_id,
    renter_id,
    start_date,
    end_date,
    status,
    id
    ]);
    res.status(200).json({ message: "Booking updated successfully" });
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
    handlePutGear,
    handleGetGearBookings,
    handleGetOneGearBooking,
    handlePostGearBookings,
    handleDeleteGearBookings,
    handlePatchGearBookings,
    handlePutGearBooking
  };
};

export default createGearHandlers;
