import { books } from "../data/books.js";

export function getRecommendations(req, res) {
  const genre = req.query.genre;

  if (!genre) {
    return res.status(400).json({ error: "Genre is required" });
  }

  const recommendedBooks = books.filter((book) => book.genre === genre);
  res.json(recommendedBooks);
}
