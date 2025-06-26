import express from "express";
import gameController from "../controllers/gameController.js";

const gameRouter = (db) => {
  const router = express.Router();
  const controller = gameController(db);

  router
    .route("/")
    .get(controller.getGames)
    .post(controller.createGame);

  router
    .route("/:id")
    .get(controller.getGame)
    .put(controller.updateGame)
    .delete(controller.deleteGame);

  return router;
};

export default gameRouter;