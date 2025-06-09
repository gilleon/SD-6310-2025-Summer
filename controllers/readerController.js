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