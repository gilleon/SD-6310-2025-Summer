// routes/bikes.routes.js
// RESTful routes for bike operations

import express from 'express';
import setupDatabase from '../dbSetup.js';
const bikesDb = setupDatabase();
import BikeService from '../services/bikes.service.js';
import BikeController from '../controllers/bikes.controller.js';
import {
  validateBikeCreate,
  validateBikeUpdate,
  validateBikePatch,
  validateBikeQuery,
  validateBikeId
} from '../validations/bikes.validation.js';

// Factory function to create routes
function createBikeRoutes() {
  const router = express.Router();
  
  const bikeService = new BikeService(bikesDb); // Use our isolated db
  const bikeController = new BikeController(bikeService);

  // GET /api/bikes - Get all bikes with optional filtering
  router.get('/', validateBikeQuery, bikeController.getAllBikes);

  // GET /api/bikes/:id - Get single bike by ID
  router.get('/:id', validateBikeId, bikeController.getBikeById);

  // GET /api/bikes/:id/availability - Check bike availability for date range
  router.get('/:id/availability', validateBikeId, bikeController.checkAvailability);

  // POST /api/bikes - Create new bike
  router.post('/', validateBikeCreate, bikeController.createBike);

  // PUT /api/bikes/:id - Full update of bike
  router.put('/:id', validateBikeId, validateBikeUpdate, bikeController.updateBike);

  // PATCH /api/bikes/:id - Partial update of bike
  router.patch('/:id', validateBikeId, validateBikePatch, bikeController.patchBike);

  // DELETE /api/bikes/:id - Delete bike
  router.delete('/:id', validateBikeId, bikeController.deleteBike);

  return router;
}

export default createBikeRoutes;