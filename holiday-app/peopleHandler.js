const handleGetPeople = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { search } = req.query;
    
    let query = 'SELECT * FROM people';
    const params = [];
    
    if (search) {
      query += ' WHERE LOWER(name) LIKE $1';
      params.push(`%${search.toLowerCase()}%`);
    }
    
    query += ' ORDER BY name';
    
    const people = await db.any(query, params);
    data.message = "People retrieved successfully";
    data.people = people;
  } catch (error) {
    console.error("Error retrieving people:", error);
    status = 500;
    data.message = "An unexpected error occurred while retrieving people";
  }
  
  res.status(status).json(data);
};

const handleGetPerson = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing person ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    const person = await db.one('SELECT * FROM people WHERE id = $1', [id]);
    data.message = "Person retrieved successfully";
    data.person = person;
    
  } catch (error) {
    console.error("Error retrieving person:", error);
    
    if (error.type === "INVALID_ID") {
      data.message = error.message;
      status = 400;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Person not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while retrieving the person";
      status = 500;
    }
  }
  
  res.status(status).json(data);
};

const handlePostPerson = async (db, req, res) => {
  let status = 201;
  const data = {};
  
  try {
    const { name, birthday, relationship, notes } = req.body;
    
    if (!name) {
      const caughtError = new Error("Missing required field: name");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
  
    const newPerson = await db.one(
      'INSERT INTO people (name, birthday, relationship, notes) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, birthday || null, relationship || null, notes || null]
    );
    
    data.message = "Person created successfully";
    data.person = newPerson;
    
  } catch (error) {
    console.error("Error creating person:", error);
    
    if (error.type === "MISSING_INPUT") {
      data.message = error.message;
      status = 400;
    } else {
      data.message = "An unexpected error occurred while creating the person";
      status = 500;
    }
  }
  
  res.status(status).json(data);
};

const handlePatchPerson = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    const updates = req.body;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing person ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    if (Object.keys(updates).length === 0) {
      const caughtError = new Error("No fields provided to update");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    const allowedFields = ['name', 'birthday', 'relationship', 'notes'];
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
    const query = `UPDATE people SET ${updateFields.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
    
    const updatedPerson = await db.one(query, values);
    
    data.message = "Person updated successfully";
    data.person = updatedPerson;
    
  } catch (error) {
    console.error("Error patching person:", error);
    
    if (error.type === "INVALID_ID" || error.type === "MISSING_INPUT" || error.type === "INVALID_INPUT") {
      data.message = error.message;
      status = 400;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Person not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while updating the person";
      status = 500;
    }
  }
  
  res.status(status).json(data);
};

const handleDeletePerson = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing person ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    const deletedPerson = await db.one(
      'DELETE FROM people WHERE id = $1 RETURNING *',
      [id]
    );
    
    data.message = "Person deleted successfully";
    data.person = deletedPerson;
    
  } catch (error) {
    console.error("Error deleting person:", error);
    
    if (error.type === "INVALID_ID") {
      data.message = error.message;
      status = 400;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Person not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while deleting the person";
      status = 500;
    }
  }
  
  res.status(status).json(data);
};

export { handleGetPeople, handleGetPerson, handlePostPerson, handlePatchPerson, handleDeletePerson };