import express from "express";
import { 
  getUserBookReview,
  startReading,
  finishReading,
  getBookReactions,
  getReaderReviews,
  updateReadingStatus
} from "../../controllers/book-journal/reviewController.js";

export default function reviewsRouter(db) {
  const router = express.Router();

  router.get("/readers/:readerId/books/:bookId", (req, res) => getUserBookReview(req, res, db));
  
  router.get("/readers/:readerId", (req, res) => getReaderReviews(req, res, db));
  
  router.get("/books/:bookId/reactions", (req, res) => getBookReactions(req, res, db));
  
  router.post("/start-reading", (req, res) => startReading(req, res, db));
  
  router.post("/finish-reading", (req, res) => finishReading(req, res, db));
  
  router.patch("/status", (req, res) => updateReadingStatus(req, res, db));

  return router;
}
