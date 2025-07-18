import { jest } from "@jest/globals"
import tripController from "../controllers/tripController.js"

const mockRes = () => {
  const res = {}
  res.status = jest.fn().mockReturnValue(res)
  res.json = jest.fn().mockReturnValue(res)
  return res
}

describe("tripController", () => {
  let db, controller, req, res

  beforeEach(() => {
    db = {
      any: jest.fn(),
      one: jest.fn(),
      oneOrNone: jest.fn(),
    }
    controller = tripController(db)
    res = mockRes()
  })

  describe("createTrip", () => {
    it("should create a trip and return 201", async () => {
      req = { body: { name: "Trip1", destination: "Paris", start_date: "2024-07-01", end_date: "2024-07-10" } }
      db.one.mockResolvedValue({ id: 1, ...req.body })
      await controller.createTrip(req, res)
      expect(db.one).toHaveBeenCalled()
      expect(res.status).toHaveBeenCalledWith(201)
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: "Trip created successfully" }))
    })

    it("should return 400 if required fields are missing", async () => {
      req = { body: { name: "Trip1" } }
      await controller.createTrip(req, res)
      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: expect.stringContaining("Missing required fields") }))
    })

    it("should handle db errors", async () => {
      req = { body: { name: "Trip1", destination: "Paris", start_date: "2024-07-01", end_date: "2024-07-10" } }
      db.one.mockRejectedValue(new Error("DB error"))
      await controller.createTrip(req, res)
      expect(res.status).toHaveBeenCalledWith(500)
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: "Error creating trip" }))
    })
  })

  describe("getTrips", () => {
    it("should return trips", async () => {
      db.any.mockResolvedValue([{ id: 1 }])
      req = {}
      await controller.getTrips(req, res)
      expect(res.status).toHaveBeenCalledWith(200)
      expect(res.json).toHaveBeenCalledWith([{ id: 1 }])
    })

    it("should handle db errors", async () => {
      db.any.mockRejectedValue(new Error("DB error"))
      req = {}
      await controller.getTrips(req, res)
      expect(res.status).toHaveBeenCalledWith(500)
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: "Error fetching trips" }))
    })
  })

  describe("updateTrip", () => {
    it("should update a trip and return success", async () => {
      req = { params: { id: 1 }, body: { name: "Trip1", destination: "Paris", start_date: "2024-07-01", end_date: "2024-07-10" } }
      db.oneOrNone.mockResolvedValue({ id: 1, ...req.body })
      await controller.updateTrip(req, res)
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: expect.stringContaining("updated successfully") }))
    })

    it("should return 404 if trip not found", async () => {
      req = { params: { id: 1 }, body: { name: "Trip1", destination: "Paris", start_date: "2024-07-01", end_date: "2024-07-10" } }
      db.oneOrNone.mockResolvedValue(null)
      await controller.updateTrip(req, res)
      expect(res.status).toHaveBeenCalledWith(404)
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: expect.stringContaining("not found") }))
    })

    it("should return 400 if required fields are missing", async () => {
      req = { params: { id: 1 }, body: { name: "Trip1" } }
      await controller.updateTrip(req, res)
      expect(res.status).toHaveBeenCalledWith(400)
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: expect.stringContaining("Missing required fields") }))
    })

    it("should handle db errors", async () => {
      req = { params: { id: 1 }, body: { name: "Trip1", destination: "Paris", start_date: "2024-07-01", end_date: "2024-07-10" } }
      db.oneOrNone.mockRejectedValue(new Error("DB error"))
      await controller.updateTrip(req, res)
      expect(res.status).toHaveBeenCalledWith(500)
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: "Error updating trip" }))
    })
  })

  describe("deleteTrip", () => {
    it("should delete a trip and return success", async () => {
      req = { params: { id: 1 } }
      db.oneOrNone.mockResolvedValue({ id: 1 })
      await controller.deleteTrip(req, res)
      expect(res.json).toHaveBeenCalledWith({ message: "Trip 1 deleted successfully" })
    })

    it("should return 404 if trip not found", async () => {
      req = { params: { id: 1 } }
      db.oneOrNone.mockResolvedValue(null)
      await controller.deleteTrip(req, res)
      expect(res.status).toHaveBeenCalledWith(404)
      expect(res.json).toHaveBeenCalledWith({ message: "Trip with ID 1 not found" })
    })

    it("should handle db errors", async () => {
      req = { params: { id: 1 } }
      db.oneOrNone.mockRejectedValue(new Error("DB error"))
      await controller.deleteTrip(req, res)
      expect(res.status).toHaveBeenCalledWith(500)
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: "Error deleting trip" }))
    })
  })
})
