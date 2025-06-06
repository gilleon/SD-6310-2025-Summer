import express from "express";
import { handleGetClimber, handleGetClimbers, handlePostClimbers, handlePutClimber, handlePatchClimber, handleDeleteClimber } from "../climbing/climberHandler.js";

export default (db) => {
  console.log("Climbing router received db:", db ? "YES" : "NO");
  
  const router = express.Router();

  // Climber routes
  router.get('/climbers', (req, res) => {
    handleGetClimbers(db, req, res);
  });

  router.get('/climbers/:id', (req, res) => {
    handleGetClimber(db, req, res);
  });

  router.post('/climbers', (req, res) => {
    handlePostClimbers(db, req, res);
  });

  router.put('/climbers/:id', (req, res) => {
    handlePutClimber(db, req, res);
  });

  router.patch('/climbers/:id', (req, res) => {
    handlePatchClimber(db, req, res);
  });

  router.delete('/climbers/:id', (req, res) => {
    handleDeleteClimber(db, req, res);
  });

  return router;
};