import express from "express";
import { getBooks, getBookById, getRecommendations } from  "../controllers/bookController.js";
const router = express.Router();

router.get("/recommendations", getRecommendations);
router.get("/", getBooks);
router.get("/:id", getBookById);

export default router;