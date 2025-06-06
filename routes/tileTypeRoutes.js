import express from "express";
import tileTypeController from "../controllers/tileTypeController.js";

const tileTypeRouter = (db) => {
  const router = express.Router();
  const controller = tileTypeController(db);

  router
    .route("/")
    .get(controller.getTileTypes)
    .post(controller.createTileType);

  router
    .route("/:id")
    .put(controller.updateTileType)
    .delete(controller.deleteTileType);

  return router;
};

export default tileTypeRouter;