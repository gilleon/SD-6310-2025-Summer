import setupDatabase from "./dbSetup.js";

const db = setupDatabase();

// GET all books or filter by genre
export async function getBooks(req, res) {
  const { genre } = req.query;
  try {
    const books = genre
      ? await db.any("SELECT * FROM books WHERE genre = $1", [genre])
      : await db.any("SELECT * FROM books");
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
