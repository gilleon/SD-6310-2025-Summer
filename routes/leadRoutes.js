import express from 'express';
import {
  handleGetLeads,
  handleGetLead,
  handlePostLead,
  handlePutLead,
  handlePatchLead,
  handleDeleteLead
} from '../leads/leadHandler.js';
import {
  handleGetLeadAnalytics,
  handleGetLeadFunnel
} from '../leads/leadAnalyticsHandler.js';

const router = express.Router();

router.get('/', (req, res, db) => handleGetLeads(req, res, db));
router.get('/:id', (req, res, db) => handleGetLead(req, res, db));
router.post('/', (req, res, db) => handlePostLead(req, res, db));
router.put('/:id', (req, res, db) => handlePutLead(req, res, db));
router.patch('/:id', (req, res, db) => handlePatchLead(req, res, db));
router.delete('/:id', (req, res, db) => handleDeleteLead(req, res, db));

router.get('/analytics/summary', (req, res, db) => handleGetLeadAnalytics(req, res, db));
router.get('/analytics/funnel', (req, res, db) => handleGetLeadFunnel(req, res, db));

export default (db) => {
  router.stack.forEach(layer => {
    if (layer.route) {
      layer.route.stack.forEach(routeLayer => {
        const originalHandler = routeLayer.handle;
        routeLayer.handle = (req, res, next) => originalHandler(req, res, db);
      });
    }
  });
  
  return router;
};