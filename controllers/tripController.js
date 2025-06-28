import { RESPONSE_CODES } from "../utils/constants.js";

const tripController = (db) => ({
  createTrip: async (req, res) => {
    try {
      const { name, destination, start_date, end_date } = req.body
      if (!name || !destination || !start_date || !end_date) {
        return res.status(400).json({
          message:
            "Bad Request: Missing required fields (name, destination, start_date, end_date).",
        })
      }
      const query = `
        INSERT INTO trips (name, destination, start_date, end_date)
        VALUES ($1, $2, $3, $4)
        RETURNING *;
      `
      const [newTrip] = await db.any(query, [
        name,
        destination,
        start_date,
        end_date,
      ])
      res.status(201).json({
        message: "Trip created successfully",
        trip: newTrip,
      })
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error creating trip", error: error.message })
    }
  },

  getTrips: async (req, res) => {
    try {
      const trips = await db.any("SELECT * FROM trips")
      res.status(RESPONSE_CODES.SUCCESS).json(trips)
    } catch (error) {
      res
        .status(RESPONSE_CODES.INTERNAL_SERVER_ERROR)
        .json({ message: "Error fetching trips", error: error.message })
    }
  },

  updateTrip: async (req, res) => {
    try {
      const { id } = req.params
      const { name, destination, start_date, end_date } = req.body
      if (!name || !destination || !start_date || !end_date) {
        return res.status(400).json({
          message:
            "Bad Request: Missing required fields (name, destination, start_date, end_date).",
        })
      }
      const query = `
        UPDATE trips
        SET name = $1, destination = $2, start_date = $3, end_date = $4
        WHERE id = $5
        RETURNING *;
      `
      const [updatedTrip] = await db.any(query, [
        name,
        destination,
        start_date,
        end_date,
        id,
      ])

      if (updatedTrip) {
        res.json({
          message: `Trip ${id} updated successfully`,
          trip: updatedTrip,
        })
      } else {
        res.status(404).json({ message: `Trip with ID ${id} not found` })
      }
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error updating trip", error: error.message })
    }
  },

  deleteTrip: async (req, res) => {
    try {
      const { id } = req.params
      const deletedTrip = await db.oneOrNone(
        "DELETE FROM trips WHERE id = $1 RETURNING *",
        [id]
      )

      if (deletedTrip) {
        res.json({ message: `Trip ${id} deleted successfully` })
      } else {
        res.status(404).json({ message: `Trip with ID ${id} not found` })
      }
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error deleting trip", error: error.message })
    }
  },

  getActivites: async (req, res) => {
    try {
      const { id } = req.params;
      const query = `SELECT * FROM ACTIVITIES WHERE tripId = $1`;
      const tripActivities = await db.any(query, [id]);

      return res.json({
        activities: tripActivities
      })
    } catch(error) {
      return res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
        message: "Unknown error occured"
      });
    }
  }
})

export default tripController
