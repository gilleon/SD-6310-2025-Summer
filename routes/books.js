import express from "express";
import { books } from "../data/books.js"; // Assuming you have a books.js file with book data
const router = express.Router();

router.get("/recommendations", (req, res) => {
  const genre = req.query.genre;
  if (!genre) {
    return res.status(400).json({ error: "Genre is required" });
  }
  const recommendedBooks = books.filter((book) => book.genre === genre);
  res.json(recommendedBooks);
}
);

export default router;