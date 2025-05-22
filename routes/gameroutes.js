import express from "express";
import gameController from "../controllers/gamecontroller.js"
const router = express.Router();

router.route(`/:id`).get(gameController.getGame)

export default router;