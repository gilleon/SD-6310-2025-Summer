import express from "express";
import { getRecommendations } from  "../controllers/bookController.js";
const router = express.Router();
router.get("/recommendations", getRecommendations);

export default router;