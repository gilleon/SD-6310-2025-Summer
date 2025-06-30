import express from 'express';
import {
  handleGetProperties,
  handleGetProperty,
  handlePostProperty,
  handlePutProperty,
  handlePatchProperty,
  handleDeleteProperty
} from '../properties/propertyHandler.js';

const propertyRouter = (db) => {
  const router = express.Router();

  router.get('/', (req, res) => handleGetProperties(req, res, db));
  router.get('/:id', (req, res) => handleGetProperty(req, res, db));
  router.post('/', (req, res) => handlePostProperty(req, res, db));
  router.put('/:id', (req, res) => handlePutProperty(req, res, db));
  router.patch('/:id', (req, res) => handlePatchProperty(req, res, db));
  router.delete('/:id', (req, res) => handleDeleteProperty(req, res, db));

  return router;
};

export default propertyRouter;