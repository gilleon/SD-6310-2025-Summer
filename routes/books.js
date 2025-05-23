import express from "express";

const books = [
  {
    id: 1,
    title: "1984",
    author: "George Orwell",
    summary: "Dystopian novel about totalitarianism.",
    genre: "dystopian",
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    summary: "A novel about racial injustice in the Deep South.",
    genre: "classic",
  },
  {
    id: 3,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    summary: "A critique of the American Dream.",
    genre: "classic",
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    summary: "A romantic novel that critiques the British landed gentry.",
    genre: "romance",
  },
  {
    id: 5,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    summary: "A story about teenage angst and alienation.",
    genre: "coming-of-age",
  },
  {
    id: 6,
    title: "Brave New World",
    author: "Aldous Huxley",
    summary: "A dystopian novel set in a technologically advanced future.",
    genre: "dystopian",
  },
];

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