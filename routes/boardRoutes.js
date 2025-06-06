import express from "express";
import boardController from "../controllers/boardController.js";

const boardRouter = (db) => {
  const router = express.Router();
  const controller = boardController(db);

  router
    .route("/")
    .get(controller.getBoards)
    .post(controller.createBoard);

  router
    .route("/:id")
    .get(controller.getBoard)
    .put(controller.updateBoard)
    .delete(controller.deleteBoard);

  return router;
};

export default boardRouter;