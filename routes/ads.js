import express from 'express';
import { handleGetUsers, handleGetUser, handlePostUser, handlePutUser, handlePatchUser, handleDeleteUser} from '../ads/adUserHandler.js';
import { handleGetListings, handleGetListing, handlePostListing, handlePutListing, handlePatchListing, handleDeleteListing} from '../ads/adListingHandler.js';

const router = express.Router();

export default (db) => {
    router.get('/ad-users', (req,res) => handleGetUsers(db,req,res));
    router.get('/ad-user/:id', (req,res) => handleGetUser(db,req,res));
    router.post('/ad-users', (req,res) => handlePostUser(db,req,res));
    router.put('/ad-users/:id', (req,res) => handlePutUser(db,req,res));
    router.patch('/ad-users/:id', (req,res) => handlePatchUser(db,req,res));
    router.delete('/ad-users/:id', (req,res) => handleDeleteUser(db,req,res));

    router.get('/ad-listings', (req,res) => handleGetListings(db,req,res));
    router.get('/ad-listings/:id', (req,res) => handleGetListing(db,req,res));
    router.post('/ad-listings', (req,res) => handlePostListing(db,req,res));
    router.put('/ad-listings/:id', (req,res) => handlePutListing(db,req,res));
    router.patch('/ad-listings/:id', (req,res) => handlePatchListing(db,req,res));
    router.delete('/ad-listings/:id', (req,res) => handleDeleteListing(db,req,res));

    return router;
}   