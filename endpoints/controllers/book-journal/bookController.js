import { books } from "../../data/books.js";

// GET all books or filter by genre
export async function getBooks(req, res, db) {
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
export async function getBookById(req, res, db) {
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

// GET book recommendations based on genre
export function getRecommendations(req, res) {
  const genre = req.query.genre;

  if (!genre) {
    return res.status(400).json({ error: "Genre is required" });
  }

  const recommendedBooks = books.filter((book) => book.genre === genre);
  res.json(recommendedBooks);
}

// Post create a new book
export async function createBook(req, res, db) {
  const { title, author, published_year, genre } = req.body;
  try {
    const newBook = await db.one(
      "INSERT INTO books (title, author, published_year, genre) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, author, published_year, genre]
    );
    res.status(201).json(newBook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Put update a book by ID
export async function updateBook(req, res, db) {
  const { id } = req.params;
  const { title, author, published_year, genre } = req.body;
  try {
    const updatedBook = await db.one(
      "UPDATE books SET title = $1, author = $2, published_year = $3, genre = $4 WHERE id = $5 RETURNING *",
      [title, author, published_year, genre, id]
    );
    res.json(updatedBook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
} 

// Delete a book by ID
export async function deleteBook(req, res, db) {
  const { id } = req.params;
  try {
    const result = await db.result("DELETE FROM books WHERE id = $1", [id]);
    if (result.rowCount > 0) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: "Book not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Patch update a book by ID
export async function patchBook(req, res, db) {
  const { id } = req.params;
  const fields = Object.keys(req.body);
  const values = Object.values(req.body);

  if (fields.length === 0) {
    return res.status(400).json({ error: "No fields to update" });
  }

  const setQuery = fields.map((field, index) => `${field} = $${index + 1}`).join(", ");

  try {
    const updatedBook = await db.one(
      `UPDATE books SET ${setQuery} WHERE id = $${fields.length + 1} RETURNING *`,
      [...values, id]
    );
    res.json(updatedBook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
