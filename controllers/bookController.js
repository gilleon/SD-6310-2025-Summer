import setupDatabase from "../dbSetup.js";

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

// GET a single book by ID
export async function getBookById(req, res) {
  const { id } = req.params;
  try {
    const book = await db.oneOrNone("SELECT * FROM books WHERE id = $1", [id]);
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ error: "Book not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}