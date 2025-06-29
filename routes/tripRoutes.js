import express from "express"
import tripController from "../controllers/tripController.js"

const tripRouter = (db) => {
  const router = express.Router()
  const controller = tripController(db)

  router.route("/").get(controller.getTrips).post(controller.createTrip)

  router.route("/:id").put(controller.updateTrip).delete(controller.deleteTrip)

  router.route("/:id/activities").get(controller.getActivities);

  return router
}

export default tripRouter
