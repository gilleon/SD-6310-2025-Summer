//testing automatic tagging
// trying to make this stupid thing work"
//adcascd
//aeaett
const createGearHandlers = (db) => {
  const handleGetGear = async (req, res) => {
    const gear = await db.any("SELECT * FROM gear");
    console.log(gear);
    res.status(200).json(gear);
  };

  const handleGetOneGear = async (req, res) => {
    const { id } = req.params;
    const gear = await db.oneOrNone("SELECT * FROM gear WHERE id = $1", [id]);
    res.status(200).json(gear);
  };

  const handlePostGear = async (req, res) => {
    const { owner_id, title, description, price_per_day, city, state, zip } =
      req.body;

    // Validate required fields
    if (
      !owner_id ||
      !title ||
      !description ||
      !price_per_day ||
      !city ||
      !state ||
      !zip
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    if (isNaN(price_per_day)) {
      return res.status(400).json({ error: "price_per_day must be a number" });
    }

    const query = `
    INSERT INTO gear (owner_id, title, description, price_per_day, city, state, zip)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *;
  `;

    try {
      const newGear = await db.one(query, [
        owner_id,
        title?.trim(),
        description?.trim(),
        price_per_day,
        city?.trim(),
        state?.trim(),
        zip?.trim(),
      ]);
      res.status(201).json([newGear]);
    } catch (error) {
      console.error("Error posting gear:", error);
      res
        .status(500)
        .json({ error: "Failed to post gear", details: error.message });
    }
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

    if (price_per_day !== undefined && isNaN(price_per_day)) {
      return res.status(400).json({ error: "price_per_day must be a number" });
    }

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
    const { owner_id, title, description, price_per_day, city, state, zip } =
      req.body;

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
    const gear = await db.any("SELECT * FROM gearBookings");
    res.status(200).json(gear);
  };

  const handleGetOneGearBooking = async (req, res) => {
    const { id } = req.params;
    const gear = await db.any("SELECT * FROM gearBookings WHERE gear_id = $1", [
      id,
    ]);
    res.status(200).json(gear);
  };

  const handlePostGearBookings = async (req, res) => {
    const { gear_id, renter_id, start_date, end_date } = req.body;
    const status = "pending"; // force status to pending

    console.log(gear_id, renter_id, start_date, end_date, status);

    const query = `
    INSERT INTO gearBookings (gear_id, renter_id, start_date, end_date, status)
    VALUES ($1, $2, $3, $4, $5)
  `;

    try {
      await db.none(query, [gear_id, renter_id, start_date, end_date, status]);

      res.status(201).json({
        message: "Booking added successfully",
      });
    } catch (error) {
      console.error("Error inserting booking:", error);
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
      await db.none(query, [renter_id, start_date, end_date, status, id]);
      res.status(200).json({ message: "Gear booking updated successfully" });
    } catch (error) {
      console.error("Patch failed:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  };

  const handlePutGearBooking = async (req, res) => {
    const { id } = req.params;
    const { gear_id, renter_id, start_date, end_date, status } = req.body;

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
        id,
      ]);
      res.status(200).json({ message: "Booking updated successfully" });
    } catch (error) {
      console.error("PUT failed:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  };

  //users

  const handleGetGearUsers = async (req, res) => {
    const users = await db.any("SELECT * FROM gearUsers");
    res.status(200).json(users);
  };

  const handleGetOneGearUser = async (req, res) => {
    const { id } = req.params;
    const user = await db.oneOrNone("SELECT * FROM gearUsers WHERE id = $1", [
      id,
    ]);
    res.status(200).json(user);
  };

  const handlePostGearUser = async (req, res) => {
    const { name, email } = req.body;
    const query = `
      INSERT INTO gearUsers (name, email)
      VALUES ($1, $2)
      RETURNING *;
    `;
    const newUser = await db.one(query, [name, email]);
    res.status(201).json([newUser]);
  };

  const handleDeleteGearUser = async (req, res) => {
    const { id } = req.params;
    const query = `
    DELETE FROM gearUsers
    WHERE id = $1
  `;

    try {
      await db.none(query, [id]);
      res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
      console.error("Delete failed:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  };

  const handlePatchGearUser = async (req, res) => {
    const { id } = req.params;
    const { email } = req.body;

    const query = `
    UPDATE gearUsers
    SET 
      email = COALESCE($1, email)
    WHERE id = $2
  `;

    try {
      await db.none(query, [email, id]);
      res.status(200).json({ message: "User updated successfully" });
    } catch (error) {
      console.error("Patch failed:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  };
  const handlePutGearUser = async (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    const query = `
    UPDATE gearUsers
    SET
      name = $1,
      email = $2
    WHERE id = $3
  `;

    try {
      await db.none(query, [name, email, id]);
      res.status(200).json({ message: "User updated successfully" });
    } catch (error) {
      console.error("PUT failed:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  };

  return {
    handleGetGear,
    handlePostGear,
    handleGetGearBookings,
    handlePostGearBookings,
    handleDeleteGear,
    handleDeleteGearBookings,
    handlePatchGear,
    handlePatchGearBookings,
    handleGetOneGear,
    handleGetOneGearBooking,
    handlePutGearBooking,
    handlePutGear,
    handleGetGearUsers,
    handleGetOneGearUser,
    handlePostGearUser,
    handleDeleteGearUser,
    handlePutGearUser,
    handlePatchGearUser,
  };
};

export default createGearHandlers;
