import express from "express";
import locationController from "../controllers/locationController.js";

const locationRouter = (db) => {
  const router = express.Router();
  const controller = locationController(db);

  router
    .route(`/`)
    .get(controller.getLocations)
    .post(controller.createLocation);

  router
    .route(`/:id`)
    .get(controller.getLocation)
    .put(controller.updateLocation)
    .delete(controller.deleteLocation);
  
  router.route(`/favorite/:id`)
    .patch(controller.patchFavoriteForLocation);

  return router;
};

export default locationRouter;