const handleGetEvents = async (db, req, res) => {
  let status = 200;
  const data = {};

  try {
    const events = await db.any(
      "SELECT * FROM events ORDER BY event_date, event_name"
    );
    data.message = "Events retrieved successfully";
    data.events = events;
  } catch (error) {
    console.error("Error retrieving events:", error);
    status = 500;
    data.message = "An unexpected error occurred while retrieving events";
  }

  res.status(status).json(data);
};

const handleGetEvent = async (db, req, res) => {
  let status = 200;
  const data = {};

  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing event ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }

    const event = await db.one("SELECT * FROM events WHERE id = $1", [id]);
    data.message = "Event retrieved successfully";
    data.event = event;
  } catch (error) {
    console.error("Error retrieving event:", error);

    if (error.type === "INVALID_ID") {
      data.message = error.message;
      status = 400;
    } else if (error.message && error.message.includes("No data returned")) {
      data.message = "Event not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while retrieving the event";
      status = 500;
    }
  }

  res.status(status).json(data);
};

const handlePostEvent = async (db, req, res) => {
  let status = 201;
  const data = {};

  try {
    const { name, event_type, event_date, recurring, description } = req.body;

    if (!name) {
      const caughtError = new Error("Missing required field: name");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }

    if (!event_type) {
      const caughtError = new Error("Missing required field: event_type");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }

    const validTypes = ["holiday", "anniversary", "special_occasion"];
    if (!validTypes.includes(event_type)) {
      const caughtError = new Error(
        `Invalid event_type. Must be one of: ${validTypes.join(", ")}`
      );
      caughtError.type = "INVALID_INPUT";
      throw caughtError;
    }

    const newEvent = await db.one(
      "INSERT INTO events (event_name, event_type, event_date, recurring, description) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [
        name,
        event_type,
        event_date || null,
        recurring !== undefined ? recurring : true,
        description || null,
      ]
    );

    data.message = "Event created successfully";
    data.event = newEvent;
  } catch (error) {
    console.error("Error creating event:", error);

    if (error.type === "MISSING_INPUT" || error.type === "INVALID_INPUT") {
      data.message = error.message;
      data.error_code = error.type;
      status = 400;
    } else {
      data.message = "An unexpected error occurred while creating the event";
      data.error_code = "SERVER_ERROR";
      status = 500;
    }
  }

  res.status(status).json(data);
};

const handlePatchEvent = async (db, req, res) => {
  let status = 200;
  const data = {};

  try {
    const { id } = req.params;
    const updates = req.body;

    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing event ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }

    if (Object.keys(updates).length === 0) {
      const caughtError = new Error("No fields provided to update");
      caughtError.type = "MISSING_INPUT";
      throw caughtError;
    }

    if (updates.event_type) {
      const validTypes = ["holiday", "anniversary", "special_occasion"];
      if (!validTypes.includes(updates.event_type)) {
        const caughtError = new Error(
          `Invalid event_type. Must be one of: ${validTypes.join(", ")}`
        );
        caughtError.type = "INVALID_INPUT";
        throw caughtError;
      }
    }

    const allowedFields = [
      "name",
      "event_type",
      "event_date",
      "recurring",
      "description",
    ];
    const updateFields = [];
    const values = [];

    let counter = 1;
    for (const [field, value] of Object.entries(updates)) {
      if (allowedFields.includes(field)) {
        updateFields.push(field + " = $" + counter);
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
    const query =
      "UPDATE events SET " +
      updateFields.join(", ") +
      " WHERE id = $" +
      values.length +
      " RETURNING *";

    const updatedEvent = await db.one(query, values);

    data.message = "Event updated successfully";
    data.event = updatedEvent;
  } catch (error) {
    console.error("Error patching event:", error);

    if (
      error.type === "INVALID_ID" ||
      error.type === "MISSING_INPUT" ||
      error.type === "INVALID_INPUT"
    ) {
      data.message = error.message;
      status = 400;
    } else if (error.message && error.message.includes("No data returned")) {
      data.message = "Event not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while updating the event";
      status = 500;
    }
  }

  res.status(status).json(data);
};

const handleDeleteEvent = async (db, req, res) => {
  let status = 200;
  const data = {};

  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      const caughtError = new Error("Invalid or missing event ID");
      caughtError.type = "INVALID_ID";
      throw caughtError;
    }

    const deletedEvent = await db.one(
      "DELETE FROM events WHERE id = $1 RETURNING *",
      [id]
    );

    data.message = "Event deleted successfully";
    data.event = deletedEvent;
  } catch (error) {
    console.error("Error deleting event:", error);

    if (error.type === "INVALID_ID") {
      data.message = error.message;
      status = 400;
    } else if (error.message && error.message.includes("No data returned")) {
      data.message = "Event not found";
      status = 404;
    } else {
      data.message = "An unexpected error occurred while deleting the event";
      status = 500;
    }
  }

  res.status(status).json(data);
};

export {
  handleGetEvents,
  handleGetEvent,
  handlePostEvent,
  handlePatchEvent,
  handleDeleteEvent,
};
