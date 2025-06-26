export async function getReaders(req, res, db) {
  try {
    const readers = await db.any("SELECT * FROM readers");
    res.json(readers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getReaderById(req, res, db) {
  const { id } = req.params;
  try {
    const reader = await db.oneOrNone("SELECT * FROM readers WHERE id = $1", [
      id,
    ]);
    if (reader) {
      res.json(reader);
    } else {
      res.status(404).json({ error: "Reader not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getReaderByEmail(req, res, db) {
  const { email } = req.query;
  try {
    const reader = await db.oneOrNone(
      "SELECT * FROM readers WHERE email = $1",
      [email]
    );
    if (reader) {
      res.json(reader);
    } else {
      res.status(404).json({ error: "Reader not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function createReader(req, res, db) {
  const { name, email } = req.body;
  try {
    const newReader = await db.one(
      "INSERT INTO readers (name, email) VALUES ($1, $2) RETURNING *",
      [name, email]
    );
    res.status(201).json(newReader);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function updateReader(req, res, db) {
  const { id } = req.params;
  const { name, email } = req.body;
  try {
    const updatedReader = await db.one(
      "UPDATE readers SET name = $1, email = $2 WHERE id = $3 RETURNING *",
      [name, email, id]
    );
    res.json(updatedReader);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function deleteReader(req, res, db) {
  const { id } = req.params;
  try {
    const result = await db.result("DELETE FROM readers WHERE id = $1", [id]);
    if (result.rowCount > 0) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: "Reader not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
