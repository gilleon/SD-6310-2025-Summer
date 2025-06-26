import express from 'express';
import setupDatabase from '../dbSetup.js';
import {
  handleGetLeads,
  handleGetLead,
  handlePostLead,
  handlePutLead,
  handlePatchLead,
  handleDeleteLead
} from '../leads/leadHandler.js';

const router = express.Router();
// const db = setupDatabase();

router.get('/', (req, res) => handleGetLeads(req, res, db));
router.get('/:id', (req, res) => handleGetLead(req, res, db));
router.post('/', (req, res) => handlePostLead(req, res, db));
router.put('/:id', (req, res) => handlePutLead(req, res, db));
router.patch('/:id', (req, res) => handlePatchLead(req, res, db));
router.delete('/:id', (req, res) => handleDeleteLead(req, res, db));

export default router;