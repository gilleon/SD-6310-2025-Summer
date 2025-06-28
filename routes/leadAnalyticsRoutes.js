import express from 'express';
import {
  handleGetLeadAnalytics,
  handleGetLeadFunnel
} from '../leads/leadAnalyticsHandler.js';

const router = express.Router();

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