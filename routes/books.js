import express from "express";
import { 
  getBooks,
  getBookById,
  getRecommendations,
  createBook,
  updateBook
} from  "../controllers/bookController.js";
const router = express.Router();

router.get("/recommendations", getRecommendations);
router.get("/", getBooks);
router.get("/:id", getBookById);
router.post("/", createBook);
router.put("/:id", updateBook);

export default router;