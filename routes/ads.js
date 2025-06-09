import express from 'express';
import { handleGetUsers, handleGetUser, handlePostUser, handlePutUser, handlePatchUser, handleDeleteUser} from '../ads/adUserHandler.js';
import { handleGetListings, handleGetListing, handlePostListing, handlePutListing, handlePatchListing, handleDeleteListing} from '../ads/adListingHandler.js';

const adrouter = express.Router();

export default (db) => {
    adrouter.get('/ad-users', (req,res) => handleGetUsers(db,req,res));
    adrouter.get('/ad-user/:id', (req,res) => handleGetUser(db,req,res));
    adrouter.post('/ad-users', (req,res) => handlePostUser(db,req,res));
    adrouter.put('/ad-users/:id', (req,res) => handlePutUser(db,req,res));
    adrouter.patch('/ad-users/:id', (req,res) => handlePatchUser(db,req,res));
    adrouter.delete('/ad-users/:id', (req,res) => handleDeleteUser(db,req,res));

    adrouter.get('/ad-listings', (req,res) => handleGetListings(db,req,res));
    adrouter.get('/ad-listings/:id', (req,res) => handleGetListing(db,req,res));
    adrouter.post('/ad-listings', (req,res) => handlePostListing(db,req,res));
    adrouter.put('/ad-listings/:id', (req,res) => handlePutListing(db,req,res));
    adrouter.patch('/ad-listings/:id', (req,res) => handlePatchListing(db,req,res));
    adrouter.delete('/ad-listings/:id', (req,res) => handleDeleteListing(db,req,res));

    return adrouter;
}   