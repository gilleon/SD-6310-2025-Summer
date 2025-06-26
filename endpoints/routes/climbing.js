import express from 'express';
import { handleGetClimber, handleGetClimbers, handlePostClimbers, handlePutClimber, handlePatchClimber, handleDeleteClimber } from '../climbing/climberHandler.js';
import { handleGetRoute, handleGetRoutes, handlePostRoutes, handlePutRoute, handlePatchRoute, handleDeleteRoute } from '../climbing/routeHandler.js';

const router = express.Router();

export default (db) => {
  // Climber routes
  router.get('/climbers', (req, res) => handleGetClimbers(db, req, res));
  router.get('/climbers/:id', (req, res) => handleGetClimber(db, req, res));
  router.post('/climbers', (req, res) => handlePostClimbers(db, req, res));
  router.put('/climbers/:id', (req, res) => handlePutClimber(db, req, res));
  router.patch('/climbers/:id', (req, res) => handlePatchClimber(db, req, res));
  router.delete('/climbers/:id', (req, res) => handleDeleteClimber(db, req, res));

  // Climbing routes
  router.get('/climbing-routes', (req, res) => handleGetRoutes(db, req, res));
  router.get('/climbing-routes/:id', (req, res) => handleGetRoute(db, req, res));
  router.post('/climbing-routes', (req, res) => handlePostRoutes(db, req, res));
  router.put('/climbing-routes/:id', (req, res) => handlePutRoute(db, req, res));
  router.patch('/climbing-routes/:id', (req, res) => handlePatchRoute(db, req, res));
  router.delete('/climbing-routes/:id', (req, res) => handleDeleteRoute(db, req, res));

  return router;
};