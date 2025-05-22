import express from "express";
import gameAssetController from "../controllers/gameassetcontroller.js"
const router = express.Router();

router.route(`/`).get(gameAssetController.getGameAssets)

export default router;