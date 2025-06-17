import express from "express";
import {
  getReaders,
  getReaderById,
  getReaderByEmail,
  createReader,
  updateReader,
  deleteReader,
} from "../../controllers/book-journal/readerController.js";

export default function readersRouter(db) {
  const router = express.Router();

  router.get("/", (req, res) => getReaders(req, res, db));
  router.get("/by-email", (req, res) => getReaderByEmail(req, res, db));
  router.get("/:id", (req, res) => getReaderById(req, res, db));
  router.post("/", (req, res) => createReader(req, res, db));
  router.put("/:id", (req, res) => updateReader(req, res, db));
  router.delete("/:id", (req, res) => deleteReader(req, res, db));

  return router;
}
