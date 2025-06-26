// routes/leases.routes.js
// RESTful routes for lease operations

import express from 'express';
import bikesDb from '../../data/bikesDbSetup.js'; // Use our isolated database connection
import LeaseService from '../../services/leases.service.js';
import LeaseController from '../../controllers/leases.controller.js';
import {
  validateLeaseCreate,
  validateLeaseUpdate,
  validateLeasePatch,
  validateLeaseQuery,
  validateLeaseId
} from '../../validations/leases.validation.js';

// Factory function to create routes
function createLeaseRoutes() {
  const router = express.Router();
  
  const leaseService = new LeaseService(bikesDb); // Use our isolated db
  const leaseController = new LeaseController(leaseService);

  // GET /api/leases - Get all leases with optional filtering
  router.get('/', validateLeaseQuery, leaseController.getAllLeases);

  // GET /api/leases/:id - Get single lease by ID
  router.get('/:id', validateLeaseId, leaseController.getLeaseById);

  // POST /api/leases - Create new lease
  router.post('/', validateLeaseCreate, leaseController.createLease);

  // PUT /api/leases/:id - Full update of lease
  router.put('/:id', validateLeaseId, validateLeaseUpdate, leaseController.updateLease);

  // PATCH /api/leases/:id - Partial update of lease
  router.patch('/:id', validateLeaseId, validateLeasePatch, leaseController.patchLease);

  // DELETE /api/leases/:id - Delete lease
  router.delete('/:id', validateLeaseId, leaseController.deleteLease);

  // GET /api/leases/bike/:bikeId - Get all leases for specific bike
  router.get('/bike/:bikeId', leaseController.getLeasesByBike);

  // GET /api/leases/renter/:renterId - Get all leases for specific renter
  router.get('/renter/:renterId', leaseController.getLeasesByRenter);

  return router;
}

export default createLeaseRoutes;