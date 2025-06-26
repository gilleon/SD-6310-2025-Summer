import express from 'express';
import { handleGetPeople, handleGetPerson, handlePostPerson, handlePatchPerson, handleDeletePerson } from '../holiday-app/peopleHandler.js';
import { handleGetEvents, handleGetEvent, handlePostEvent, handlePatchEvent, handleDeleteEvent } from '../holiday-app/eventsHandler.js';
import { handleGetGiftIdeas, handleGetGiftIdea, handlePostGiftIdea, handlePutGiftIdea, handlePatchGiftIdea, handleDeleteGiftIdea } from '../holiday-app/giftIdeasHandler.js';

const router = express.Router();

export default (db) => {
  // People
  router.get('/people', (req, res) => handleGetPeople(db, req, res));
  router.get('/people/:id', (req, res) => handleGetPerson(db, req, res));
  router.post('/people', (req, res) => handlePostPerson(db, req, res));
  router.patch('/people/:id', (req, res) => handlePatchPerson(db, req, res));
  router.delete('/people/:id', (req, res) => handleDeletePerson(db, req, res));

  // Events
  router.get('/events', (req, res) => handleGetEvents(db, req, res));
  router.get('/events/:id', (req, res) => handleGetEvent(db, req, res));
  router.post('/events', (req, res) => handlePostEvent(db, req, res));
  router.patch('/events/:id', (req, res) => handlePatchEvent(db, req, res));
  router.delete('/events/:id', (req, res) => handleDeleteEvent(db, req, res));

  // Gift Ideas
  router.get('/gift-ideas', (req, res) => handleGetGiftIdeas(db, req, res));
  router.get('/gift-ideas/:id', (req, res) => handleGetGiftIdea(db, req, res));
  router.post('/gift-ideas', (req, res) => handlePostGiftIdea(db, req, res));
  router.put('/gift-ideas/:id', (req, res) => handlePutGiftIdea(db, req, res));
  router.patch('/gift-ideas/:id', (req, res) => handlePatchGiftIdea(db, req, res));
  router.delete('/gift-ideas/:id', (req, res) => handleDeleteGiftIdea(db, req, res));

  return router;
};