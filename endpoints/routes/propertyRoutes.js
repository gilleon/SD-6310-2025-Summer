import express from 'express';
import setupDatabase from '../dbSetup.js';
import {
  handleGetProperties,
  handleGetProperty,
  handlePostProperty,
  handlePutProperty,
  handlePatchProperty,
  handleDeleteProperty
} from '../properties/propertyHandler.js';

const router = express.Router();
// const db = setupDatabase();

router.get('/', (req, res) => handleGetProperties(req, res, db));
router.get('/:id', (req, res) => handleGetProperty(req, res, db));
router.post('/', (req, res) => handlePostProperty(req, res, db));
router.put('/:id', (req, res) => handlePutProperty(req, res, db));
router.patch('/:id', (req, res) => handlePatchProperty(req, res, db));
router.delete('/:id', (req, res) => handleDeleteProperty(req, res, db));

export default router;