import { createNewClimberRecord, handleClimberCreationError, handleClimberUpdateError, updateClimberRecord, validateClimberFields, validateClimberUpdateFields } from "./climbingHelpers.js";

const handleGetClimber = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    
    // Validate ID
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing climber ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    const climber = await db.one('SELECT * FROM climbers WHERE id = $1', [id]);
    data.message = "Climber retrieved successfully";
    data.climber = climber;
    
  } catch (error) {
    console.error("Error retrieving climber:", error);
    
    if (error.type === "INVALID_ID") {
      data.message = error.message;
      status = 400;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Climber not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while retrieving the climber";
      status = 500;
    }
  }
  
  res.status(status).json(data);
}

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
    validateClimberFields(climber_name, email, experience_level);
    const newClimber = await createNewClimberRecord([climber_name, email, experience_level, home_crag]);
    data.message = "Climber created successfully";
    data.climber = newClimber;
    
  } catch (error) {
    const errorData = handleClimberCreationError(error);
    data.message = errorData.message;
    status = errorData.status;
  }
  
  res.status(status).json(data);
}

const handlePutClimber = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    const { climber_name, email, experience_level, home_crag } = req.body;
    validateClimberUpdateFields(id, climber_name, email, experience_level);
    // Update the climber in db
    const updatedClimber = await updateClimberRecord(db, [climber_name, email, experience_level, home_crag, id]);
    data.message = "Climber updated successfully";
    data.climber = updatedClimber;

  } catch (error) {
    const errorData = handleClimberUpdateError(error);
    data.message = errorData.message;
    status = errorData.status;
  }
  
  res.status(status).json(data);
}

const handlePatchClimber = async (db, req, res) => {
  console.log("PATCH request body:", req.body);
  console.log("Experience level value:", req.body.experience_level);
  console.log("Experience level type:", typeof req.body.experience_level);
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    const updates = req.body;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing climber ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    // Check if any updates provided
    if (Object.keys(updates).length === 0) {
      const caughtError = new Error("No fields provided to update");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    // Validate experience_level if provided
    if (updates.experience_level) {
      const validLevels = ['beginner', 'intermediate', 'advanced'];
      if (!validLevels.includes(updates.experience_level)) {
        const caughtError = new Error(`Invalid experience_level. Must be one of: ${validLevels.join(', ')}`);
        caughtError.type = "INVALID_INPUT";
        throw caughtError;
      }
    }
    
    // Builds a dynamic update query
    const allowedFields = ['climber_name', 'email', 'experience_level', 'home_crag'];
    const updateFields = [];
    const values = [];
    let paramIndex = 1;
    
    for (const [field, value] of Object.entries(updates)) {
      if (allowedFields.includes(field)) {
        updateFields.push(`${field} = $${paramIndex}`);
        values.push(value);
        paramIndex++;
      }
    }
    
    if (updateFields.length === 0) {
      const caughtError = new Error("No valid fields provided to update");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    values.push(id); // Add ID as the last param
    const query = `UPDATE climbers SET ${updateFields.join(', ')} WHERE id = $${paramIndex} RETURNING *`; 
    console.log("Final query:", query);
    console.log("Final values:", values)
    const updatedClimber = await db.one(query, values);
    
    data.message = "Climber updated successfully";
    data.climber = updatedClimber;
    
  } catch (error) {
    console.error("Error patching climber:", error);
    
    if (error.type === "INVALID_ID" || error.type === "MISSING_INPUT" || error.type === "INVALID_INPUT") {
      data.message = error.message;
      status = 400;
    } else if (error.code === '23505') {
      data.message = "A climber with this email already exists";
      status = 409;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Climber not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while updating the climber";
      status = 500;
    }
  }
  
  res.status(status).json(data);
}

const handleDeleteClimber = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing climber ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    // Delete climber from db
    const deletedClimber = await db.one(
      'DELETE FROM climbers WHERE id = $1 RETURNING *',
      [id]
    );
    
    data.message = "Climber deleted successfully";
    data.climber = deletedClimber;
    
  } catch (error) {
    console.error("Error deleting climber:", error);
    
    if (error.type === "INVALID_ID") {
      data.message = error.message;
      status = 400;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Climber not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while deleting the climber";
      status = 500;
    }
  }
  
  res.status(status).json(data);
}

export { handleGetClimber, handleGetClimbers, handlePostClimbers, handlePutClimber, handlePatchClimber, handleDeleteClimber }