import express from "express";
import gameController from "../controllers/gameController.js"
const router = express.Router();

router.route(`/:id`).get(gameController.getGame)

export default router;