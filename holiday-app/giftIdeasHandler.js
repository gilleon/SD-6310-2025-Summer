class GiftIdea {
  constructor(data) { this.data = data; }
  toJSON() { return this.data; }
}

class DatabaseConnector {
  constructor(database) { this.database = database; }
  async executeQuery(query, parameters) { return await this.database.any(query, parameters); }
}

class GiftIdeasGateway {
  constructor(connector) { this.connector = connector; }

  async findGiftIdeas(filters) {
    const { query, parameters } = this._buildQuery(filters);
    const rows = await this.connector.executeQuery(query, parameters);
    return rows.map(row => new GiftIdea(row));
  }

  _buildQuery(filters) {
    const baseQuery = `
      SELECT gi.*, p.name as person_name, e.name as event_name 
      FROM gift_ideas gi
      JOIN people p ON gi.person_id = p.id
      LEFT JOIN events e ON gi.event_id = e.id
    `;
    
    const conditions = [];
    const parameters = [];
    
    if (filters.personId) {
      conditions.push(`gi.person_id = $${conditions.length + 1}`);
      parameters.push(filters.personId);
    }
    if (filters.eventId) {
      conditions.push(`gi.event_id = $${conditions.length + 1}`);
      parameters.push(filters.eventId);
    }
    if (filters.status) {
      conditions.push(`gi.status = $${conditions.length + 1}`);
      parameters.push(filters.status);
    }
    
    const whereClause = conditions.length > 0 ? ` WHERE ${conditions.join(' AND ')}` : '';
    return { query: baseQuery + whereClause + ' ORDER BY gi.id', parameters };
  }
}

const handleGetGiftIdeas = async (database, request, response) => {
  try {
    const { person_id, event_id, status } = request.query;
    const connector = new DatabaseConnector(database);
    const gateway = new GiftIdeasGateway(connector);
    const filters = { personId: person_id, eventId: event_id, status };
    const giftIdeas = await gateway.findGiftIdeas(filters);
    
    response.status(200).json({
      message: "Gift ideas retrieved successfully",
      gift_ideas: giftIdeas.map(idea => idea.toJSON())
    });
  } catch (error) {
    console.error("Error retrieving gift ideas:", error);
    response.status(500).json({
      message: "An unexpected error occurred while retrieving gift ideas"
    });
  }
};

const handleGetGiftIdea = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing gift idea ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    const giftIdea = await db.one(`
      SELECT gi.*, p.name as person_name, e.name as event_name 
      FROM gift_ideas gi
      JOIN people p ON gi.person_id = p.id
      LEFT JOIN events e ON gi.event_id = e.id
      WHERE gi.id = $1
    `, [id]);
    
    data.message = "Gift idea retrieved successfully";
    data.gift_idea = giftIdea;
    
  } catch (error) {
    console.error("Error retrieving gift idea:", error);
    
    if (error.type === "INVALID_ID") {
      data.message = error.message;
      status = 400;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Gift idea not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while retrieving the gift idea";
      status = 500;
    }
  }
  
  res.status(status).json(data);
};

const handlePostGiftIdea = async (db, req, res) => {
  let status = 201;
  const data = {};
  
  try {
    const { person_id, event_id, idea, description, price_range, status: giftStatus, url } = req.body;
    
    if (!person_id) {
      const caughtError = new Error("Missing required field: person_id");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    if (!idea) {
      const caughtError = new Error("Missing required field: idea");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    const personExists = await db.oneOrNone('SELECT id FROM people WHERE id = $1', [person_id]);
    if (!personExists) {
      const caughtError = new Error("Person not found");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    if (event_id) {
      const eventExists = await db.oneOrNone('SELECT id FROM events WHERE id = $1', [event_id]);
      if (!eventExists) {
        const caughtError = new Error("Event not found");
        caughtError.type = "INVALID_INPUT";
        throw caughtError;
      }
    }
    
    if (giftStatus) {
      const validStatuses = ['idea', 'purchased', 'given'];
      if (!validStatuses.includes(giftStatus)) {
        const caughtError = new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
        caughtError.type = "INVALID_INPUT";
        throw caughtError;
      }
    }
    
    const newGiftIdea = await db.one(
      'INSERT INTO gift_ideas (person_id, event_id, idea, description, price_range, status, url) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [person_id, event_id || null, idea, description || null, price_range || null, giftStatus || 'idea', url || null]
    );
    
    data.message = "Gift idea created successfully";
    data.gift_idea = newGiftIdea;
    
  } catch (error) {
    console.error("Error creating gift idea:", error);
    
    if (error.type === "MISSING_INPUT" || error.type === "INVALID_INPUT") {
      data.message = error.message;
      status = 400;
    } else if (error.code === '23503') {
      data.message = "Invalid person_id or event_id";
      status = 400;
    } else {
      data.message = "An unexpected error occurred while creating the gift idea";
      status = 500;
    }
  }
  
  res.status(status).json(data);
};

const handlePutGiftIdea = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    const { person_id, event_id, idea, description, price_range, status: giftStatus, url } = req.body;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing gift idea ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    if (!person_id) {
      const caughtError = new Error("Missing required field: person_id");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    if (!idea) {
      const caughtError = new Error("Missing required field: idea");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    const personExists = await db.oneOrNone('SELECT id FROM people WHERE id = $1', [person_id]);
    if (!personExists) {
      const caughtError = new Error("Person not found");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    if (event_id) {
      const eventExists = await db.oneOrNone('SELECT id FROM events WHERE id = $1', [event_id]);
      if (!eventExists) {
        const caughtError = new Error("Event not found");
        caughtError.type = "INVALID_INPUT";
        throw caughtError;
      }
    }
    
    if (giftStatus) {
      const validStatuses = ['idea', 'purchased', 'given'];
      if (!validStatuses.includes(giftStatus)) {
        const caughtError = new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
        caughtError.type = "INVALID_INPUT";
        throw caughtError;
      }
    }
    
    const updatedGiftIdea = await db.one(
      'UPDATE gift_ideas SET person_id = $1, event_id = $2, idea = $3, description = $4, price_range = $5, status = $6, url = $7 WHERE id = $8 RETURNING *',
      [person_id, event_id || null, idea, description || null, price_range || null, giftStatus || 'idea', url || null, id]
    );
    
    data.message = "Gift idea updated successfully";
    data.gift_idea = updatedGiftIdea;
    
  } catch (error) {
    console.error("Error updating gift idea:", error);
    
    if (error.type === "INVALID_ID" || error.type === "MISSING_INPUT" || error.type === "INVALID_INPUT") {
      data.message = error.message;
      status = 400;
    } else if (error.code === '23503') {
      data.message = "Invalid person_id or event_id";
      status = 400;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Gift idea not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while updating the gift idea";
      status = 500;
    }
  }
  
  res.status(status).json(data);
};

const handlePatchGiftIdea = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    const updates = req.body;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing gift idea ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    if (Object.keys(updates).length === 0) {
      const caughtError = new Error("No fields provided to update");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }
    
    if (updates.person_id) {
      const personExists = await db.oneOrNone('SELECT id FROM people WHERE id = $1', [updates.person_id]);
      if (!personExists) {
        const caughtError = new Error("Person not found");
        caughtError.type = "INVALID_INPUT";
        throw caughtError;
      }
    }
    
    if (updates.event_id) {
      const eventExists = await db.oneOrNone('SELECT id FROM events WHERE id = $1', [updates.event_id]);
      if (!eventExists) {
        const caughtError = new Error("Event not found");
        caughtError.type = "INVALID_INPUT";
        throw caughtError;
      }
    }
    
    if (updates.status) {
      const validStatuses = ['idea', 'purchased', 'given'];
      if (!validStatuses.includes(updates.status)) {
        const caughtError = new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
        caughtError.type = "INVALID_INPUT";
        throw caughtError;
      }
    }
    
    const allowedFields = ['person_id', 'event_id', 'idea', 'description', 'price_range', 'status', 'url'];
    const updateFields = [];
    const values = [];
    
    let counter = 1;
    for (const [field, value] of Object.entries(updates)) {
      if (allowedFields.includes(field)) {
        updateFields.push(field + ' = $' + counter);
        values.push(value);
        counter++;
      }
    }
    
    if (updateFields.length === 0) {
      const caughtError = new Error("No valid fields provided to update");
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }
    
    values.push(id);
    const query = 'UPDATE gift_ideas SET ' + updateFields.join(', ') + ' WHERE id = $' + values.length + ' RETURNING *';
    
    const updatedGiftIdea = await db.one(query, values);
    
    data.message = "Gift idea updated successfully";
    data.gift_idea = updatedGiftIdea;
    
  } catch (error) {
    console.error("Error patching gift idea:", error);
    
    if (error.type === "INVALID_ID" || error.type === "MISSING_INPUT" || error.type === "INVALID_INPUT") {
      data.message = error.message;
      status = 400;
    } else if (error.code === '23503') {
      data.message = "Invalid person_id or event_id";
      status = 400;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Gift idea not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while updating the gift idea";
      status = 500;
    }
  }
  
  res.status(status).json(data);
};

const handleDeleteGiftIdea = async (db, req, res) => {
  let status = 200;
  const data = {};
  
  try {
    const { id } = req.params;
    
    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing gift idea ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }
    
    const deletedGiftIdea = await db.one(
      'DELETE FROM gift_ideas WHERE id = $1 RETURNING *',
      [id]
    );
    
    data.message = "Gift idea deleted successfully";
    data.gift_idea = deletedGiftIdea;
    
  } catch (error) {
    console.error("Error deleting gift idea:", error);
    
    if (error.type === "INVALID_ID") {
      data.message = error.message;
      status = 400;
    } else if (error.message && error.message.includes('No data returned')) {
      data.message = "Gift idea not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while deleting the gift idea";
      status = 500;
    }
  }
  
  res.status(status).json(data);
};

export { handleGetGiftIdeas, handleGetGiftIdea, handlePostGiftIdea, handlePutGiftIdea, handlePatchGiftIdea, handleDeleteGiftIdea };