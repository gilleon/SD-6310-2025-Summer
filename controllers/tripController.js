import { RESPONSE_CODES } from "../utils/constants.js";
import tripDb from "../db/tripDb.js";
import { toTrip, toActivity } from "../gateways/tripGateway.js";
import { validateTrip } from "../validations/tripService.js";

const tripController = (db) => {
  const dbApi = tripDb(db);

  return {
    createTrip: async (req, res) => {
      try {
        const trip = req.body;
        validateTrip(trip);
        const newTrip = await dbApi.insertTrip(trip);
        res.status(201).json({
          message: "Trip created successfully",
          trip: toTrip(newTrip),
        });
      } catch (error) {
        if (error.message && error.message.startsWith("Missing required")) {
          res.status(400).json({ message: error.message });
        } else {
          res.status(500).json({ message: "Error creating trip" });
        }
      }
    },

    getTrips: async (req, res) => {
      try {
        const trips = await dbApi.getAllTrips();
        res.status(RESPONSE_CODES.SUCCESS).json(trips.map(toTrip));
      } catch (error) {
        res
          .status(RESPONSE_CODES.INTERNAL_SERVER_ERROR)
          .json({ message: "Error fetching trips", error: error.message });
      }
    },

    updateTrip: async (req, res) => {
      try {
        const { id } = req.params;
        const trip = req.body;
        validateTrip(trip);
        const updatedTrip = await dbApi.updateTrip(id, trip);
        if (updatedTrip) {
          res.json({
            message: `Trip ${id} updated successfully`,
            trip: toTrip(updatedTrip),
          });
        } else {
          res.status(404).json({ message: `Trip with ID ${id} not found` });
        }
      } catch (error) {
        if (error.message && error.message.startsWith("Missing required")) {
          res.status(400).json({ message: error.message });
        } else {
          res.status(500).json({ message: "Error updating trip" });
        }
      }
    },

    deleteTrip: async (req, res) => {
      try {
        const { id } = req.params;
        const deletedTrip = await dbApi.deleteTrip(id);
        if (deletedTrip) {
          res.json({ message: `Trip ${id} deleted successfully` });
        } else {
          res.status(404).json({ message: `Trip with ID ${id} not found` });
        }
      } catch (error) {
        res
          .status(RESPONSE_CODES.INTERNAL_SERVER_ERROR)
          .json({ message: "Error deleting trip", error: error.message });
      }
    },

    getActivities: async (req, res) => {
      try {
        const { id } = req.params;
        const tripActivities = await dbApi.getActivities(id);
        res.json({
          activities: tripActivities.map(toActivity),
        });
      } catch (error) {
        res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
          message: "Unknown error occurred",
        });
      }
    },
  };
};

export default tripController;