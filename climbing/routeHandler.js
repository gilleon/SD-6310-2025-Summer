const handleGetRoute = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing route ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    const route = await db.one('SELECT * FROM climbing_routes WHERE id = $1', [id]);
    data.message = "Route retrieved successfully";
    data.route = route;
    
  } catch (error) {
    console.error("Error retrieving route:", error);
    
    if (error.type === "INVALID_ID") {
      data.message = error.message;
      status = 400;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Route not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while retrieving the route";
      status = 500;
    }
  }
  
  res.status(status).json(data);
}

const handleGetRoutes = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { route_type, location, grade, sort_by, sort_order } = req.query;
    
    // Build WHERE conditions
    const conditions = [];
    const values = [];
    let paramIndex = 1;
    
    if (route_type) {
      conditions.push(`route_type = $${paramIndex}`);
      values.push(route_type);
      paramIndex++;
    }
    
    if (location) {
      conditions.push(`location ILIKE $${paramIndex}`);
      values.push(`%${location}%`);
      paramIndex++;
    }
    
    if (grade) {
      conditions.push(`grade = $${paramIndex}`);
      values.push(grade);
      paramIndex++;
    }
    
    // Build WHERE clause
    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    
    // Build final query (default order by route name)
    const query = `SELECT * FROM climbing_routes ${whereClause} ORDER BY route_name`;
    
    const routes = await db.any(query, values);
    data.message = "Routes retrieved successfully";
    data.routes = routes;
    data.filters_applied = {
      route_type: route_type || null,
      location: location || null,
      grade: grade || null
    };
  } catch (error) {
    console.error("Error retrieving routes:", error);
    status = 500;
    data.message = "An unexpected error occurred while retrieving routes";
  }
  
  res.status(status).json(data);
}

const handlePostRoutes = async (db, req, res) => {
  let status = 201;
  const data = {};
  
  try {
    const { route_name, grade, route_type, location, length_feet, description, first_ascent_year, rating } = req.body;
    
    // Input validation
    if (!route_name) {
      const caughtError = new Error("Missing required field: route_name");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    if (!grade) {
      const caughtError = new Error("Missing required field: grade");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    if (!route_type) {
      const caughtError = new Error("Missing required field: route_type");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    if (!location) {
      const caughtError = new Error("Missing required field: location");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    // route_type validation
    const validTypes = ['sport', 'trad', 'boulder', 'toprope'];
    if (!validTypes.includes(route_type)) {
      const caughtError = new Error(`Invalid route_type. Must be one of: ${validTypes.join(', ')}`);
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    // route length validation
    if (length_feet !== null && length_feet !== undefined && (isNaN(length_feet) || length_feet < 0)) {
      const caughtError = new Error("length_feet must be a positive number or null");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    if (first_ascent_year !== null && first_ascent_year !== undefined && (isNaN(first_ascent_year) || first_ascent_year < 1800 || first_ascent_year > new Date().getFullYear())) {
      const caughtError = new Error("first_ascent_year must be a valid year between 1800 and current year");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    if (rating !== null && rating !== undefined && (isNaN(rating) || rating < 0 || rating > 5)) {
      const caughtError = new Error("rating must be a number between 0 and 5");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    // Insert the new route into db
    const newRoute = await db.one(
      'INSERT INTO climbing_routes (route_name, grade, route_type, location, length_feet, description, first_ascent_year, rating) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [route_name, grade, route_type, location, length_feet, description, first_ascent_year, rating]
    );
    
    data.message = "Route created successfully";
    data.route = newRoute;
    
  } catch (error) {
    console.error("Error creating route:", error);
    
    if (error.type === "MISSING_INPUT" || error.type === "INVALID_INPUT") {
      data.message = error.message;
      status = 400;
    } else if (error.code === '23505') {
      data.message = "A route with this name already exists";
      status = 409;
    } else {
      data.message = "An unexpected error occurred while creating the route";
      status = 500;
    }
  }
  
  res.status(status).json(data);
}

const handlePutRoute = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    const { route_name, grade, route_type, location, length_feet, description, first_ascent_year, rating } = req.body;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing route ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    // All fields required for PUT
    if (!route_name) {
      const caughtError = new Error("Missing required field: route_name");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    if (!grade) {
      const caughtError = new Error("Missing required field: grade");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    if (!route_type) {
      const caughtError = new Error("Missing required field: route_type");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    if (!location) {
      const caughtError = new Error("Missing required field: location");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    // Validate route_type
    const validTypes = ['sport', 'trad', 'boulder', 'toprope'];
    if (!validTypes.includes(route_type)) {
      const caughtError = new Error(`Invalid route_type. Must be one of: ${validTypes.join(', ')}`);
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    // Validate route length
    if (length_feet !== null && length_feet !== undefined && (isNaN(length_feet) || length_feet < 0)) {
      const caughtError = new Error("length_feet must be a positive number or null");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    if (first_ascent_year !== null && first_ascent_year !== undefined && (isNaN(first_ascent_year) || first_ascent_year < 1800 || first_ascent_year > new Date().getFullYear())) {
      const caughtError = new Error("first_ascent_year must be a valid year between 1800 and current year");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    if (rating !== null && rating !== undefined && (isNaN(rating) || rating < 0 || rating > 5)) {
      const caughtError = new Error("rating must be a number between 0 and 5");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    // Update the route in db
    const updatedRoute = await db.one(
      'UPDATE climbing_routes SET route_name = $1, grade = $2, route_type = $3, location = $4, length_feet = $5, description = $6, first_ascent_year = $7, rating = $8 WHERE id = $9 RETURNING *',
      [route_name, grade, route_type, location, length_feet, description, first_ascent_year, rating, id]
    );
    
    data.message = "Route updated successfully";
    data.route = updatedRoute;
    
  } catch (error) {
    console.error("Error updating route:", error);
    
    if (error.type === "INVALID_ID" || error.type === "MISSING_INPUT" || error.type === "INVALID_INPUT") {
      data.message = error.message;
      status = 400;
    } else if (error.code === '23505') {
      data.message = "A route with this name already exists";
      status = 409;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Route not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while updating the route";
      status = 500;
    }
  }
  
  res.status(status).json(data);
}

const handlePatchRoute = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    const updates = req.body;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing route ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    // Check if any updates
    if (Object.keys(updates).length === 0) {
      const caughtError = new Error("No fields provided to update");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    // Validate route_type if provided
    if (updates.route_type) {
      const validTypes = ['sport', 'trad', 'boulder', 'toprope'];
      if (!validTypes.includes(updates.route_type)) {
        const caughtError = new Error(`Invalid route_type. Must be one of: ${validTypes.join(', ')}`);
        caughtError.type = "INVALID_INPUT";
        throw caughtError;
      }
    }
    
    // Validate route length
    if (updates.length_feet !== undefined && updates.length_feet !== null && (isNaN(updates.length_feet) || updates.length_feet < 0)) {
      const caughtError = new Error("length_feet must be a positive number or null");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    if (updates.first_ascent_year !== undefined && updates.first_ascent_year !== null && (isNaN(updates.first_ascent_year) || updates.first_ascent_year < 1800 || updates.first_ascent_year > new Date().getFullYear())) {
      const caughtError = new Error("first_ascent_year must be a valid year between 1800 and current year");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    if (updates.rating !== undefined && updates.rating !== null && (isNaN(updates.rating) || updates.rating < 0 || updates.rating > 5)) {
      const caughtError = new Error("rating must be a number between 0 and 5");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    // Build dynamic update query
    const allowedFields = ['route_name', 'grade', 'route_type', 'location', 'length_feet', 'description', 'first_ascent_year', 'rating'];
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
    
    values.push(id); // Add ID as the last parameter
    const query = `UPDATE climbing_routes SET ${updateFields.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
    
    const updatedRoute = await db.one(query, values);
    
    data.message = "Route updated successfully";
    data.route = updatedRoute;
    
  } catch (error) {
    console.error("Error patching route:", error);
    
    if (error.type === "INVALID_ID" || error.type === "MISSING_INPUT" || error.type === "INVALID_INPUT") {
      data.message = error.message;
      status = 400;
    } else if (error.code === '23505') {
      data.message = "A route with this name already exists";
      status = 409;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Route not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while updating the route";
      status = 500;
    }
  }
  
  res.status(status).json(data);
}

const handleDeleteRoute = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing route ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    // Delete route from db
    const deletedRoute = await db.one(
      'DELETE FROM climbing_routes WHERE id = $1 RETURNING *',
      [id]
    );
    
    data.message = "Route deleted successfully";
    data.route = deletedRoute;
    
  } catch (error) {
    console.error("Error deleting route:", error);
    
    if (error.type === "INVALID_ID") {
      data.message = error.message;
      status = 400;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Route not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while deleting the route";
      status = 500;
    }
  }
  
  res.status(status).json(data);
}

export { handleGetRoute, handleGetRoutes, handlePostRoutes, handlePutRoute, handlePatchRoute, handleDeleteRoute };