import express from "express";
import { 
  getBooks,
  getBookById,
  getRecommendations,
  createBook,
  updateBook,
  deleteBook,
  patchBook,
} from  "../../controllers/book-journal/bookController.js";

export default function booksRouter(db) {
  const router = express.Router();

  router.get("/recommendations", (req, res) => getRecommendations(req, res));
  router.get("/", (req, res) => getBooks(req, res, db));
  router.get("/:id", (req, res) => getBookById(req, res, db));
  router.post("/", (req, res) => createBook(req, res, db));
  router.put("/:id", (req, res) => updateBook(req, res, db));
  router.delete("/:id", (req, res) => deleteBook(req, res, db));
  router.patch("/:id", (req, res) => patchBook(req, res, db));
  return router;
}