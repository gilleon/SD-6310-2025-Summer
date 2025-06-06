const handleGetClimbers = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const climbers = await db.any('SELECT * FROM climbers ORDER BY id');
    data.message = "Climbers retrieved successfully";
    data.climbers = climbers;
  } catch (error) {
    console.error("Error retrieving climbers:", error);
    status = 500;
    data.message = "An unexpected error occurred while retrieving climbers";
  }
  
  res.status(status).json(data);
}

const handlePostClimbers = async (db, req, res) => {
  let status = 201;
  const data = {};
  
  try {
    const { climber_name, email, experience_level, home_crag } = req.body;
    
    // Input validation
    if (!climber_name) {
      const caughtError = new Error("Missing required field: climber_name");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    if (!email) {
      const caughtError = new Error("Missing required field: email");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    if (!experience_level) {
      const caughtError = new Error("Missing required field: experience_level");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    // Experience_level validation
    const validLevels = ['beginner', 'intermediate', 'advanced', 'expert'];
    if (!validLevels.includes(experience_level)) {
      const caughtError = new Error(`Invalid experience_level. Must be one of: ${validLevels.join(', ')}`);
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    // Insert the new climber
    const newClimber = await db.one(
      'INSERT INTO climbers (climber_name, email, experience_level, home_crag) VALUES ($1, $2, $3, $4) RETURNING *',
      [climber_name, email, experience_level, home_crag]
    );
    
    data.message = "Climber created successfully";
    data.climber = newClimber;
    
  } catch (error) {
    console.error("Error creating climber:", error);

    if (error.type === "MISSING_INPUT" || error.type === "INVALID_INPUT") {
      data.message = error.message;
      status = 400;
    } else if (error.code === '23505') { // Postgres error code for unique violation
      data.message = "A climber with this email already exists";
      status = 409;
    } else {
      data.message = "An unexpected error occurred while creating the climber";
      status = 500;
    }
  }
  
  res.status(status).json(data);
}

export { handleGetClimbers, handlePostClimbers }