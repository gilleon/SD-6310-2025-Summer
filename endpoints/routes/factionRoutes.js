import express from "express";
import factionController from "../controllers/factionController.js";

const factionRouter = (db) => {
  const router = express.Router();
  const controller = factionController(db);

  router
    .route("/")
    .get(controller.getFactions)
    .post(controller.createFaction);

  router
    .route("/:id")
    .get(controller.getFaction)
    .put(controller.updateFaction)
    .delete(controller.deleteFaction);

  return router;
};

export default factionRouter;