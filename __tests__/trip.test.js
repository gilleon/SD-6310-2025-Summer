import express from "express"
import supertest from "supertest"
import tripRouter from "../routes/tripRoutes.js"
import db from "../db.js"
import fs from "fs"
import path from "path"

const getSql = (filePath) => {
  const __dirname = path.dirname(new URL(import.meta.url).pathname.substring(1))
  return fs.readFileSync(path.join(__dirname, filePath), "utf8")
}

const app = express()
app.use(express.json())
app.use("/trips", tripRouter(db))

const request = supertest(app)

describe("API Endpoints for /trips", () => {
  let createdTripId

  beforeAll(async () => {
    const setupSql = getSql("../sql/trip-db/create-trips-table.sql")
    await db.none(setupSql)
  })

  afterAll(() => {
    db.$pool.end()
  })

  describe("POST /trips", () => {
    it("should create a new trip successfully", async () => {
      const newTrip = {
        name: "Climbing Expedition",
        destination: "Mount Everest",
        start_date: "2026-04-01",
        end_date: "2026-05-30",
      }

      const response = await request.post("/trips").send(newTrip).expect(201)

      expect(response.body.message).toBe("Trip created successfully")
      expect(response.body.trip).toBeDefined()
      expect(response.body.trip.name).toBe(newTrip.name)
      expect(response.body.trip.id).toBeDefined()

      createdTripId = response.body.trip.id
    })

    it("should return a 500 error if required data is missing", async () => {
      const incompleteTrip = {
        name: "A trip with no dates",
      }
      const response = await request
        .post("/trips")
        .send(incompleteTrip)
        .expect(500)

      expect(response.body.message).toBe("Error creating trip")
    })
  })

  describe("GET /trips", () => {
    it("should retrieve a list of all trips", async () => {
      const response = await request.get("/trips").expect(200)

      expect(Array.isArray(response.body)).toBe(true)
      expect(response.body.length).toBe(16)
      const foundTrip = response.body.find((trip) => trip.id === createdTripId)
      expect(foundTrip).toBeDefined()
      expect(foundTrip.name).toBe("Climbing Expedition")
    })
  })

  describe("PUT /trips/:id", () => {
    it("should update an existing trip successfully", async () => {
      const updates = {
        name: "Updated Climbing Expedition",
        destination: "K2",
        start_date: "2027-04-01",
        end_date: "2027-05-30",
      }

      const response = await request
        .put(`/trips/${createdTripId}`)
        .send(updates)
        .expect(200)

      expect(response.body.trip.name).toBe(updates.name)
      expect(response.body.trip.destination).toBe(updates.destination)
    })

    it("should return a 404 error for a non-existent trip ID", async () => {
      await request.put("/trips/99999").send({ name: "Ghost Trip" }).expect(404)
    })
  })

  describe("DELETE /trips/:id", () => {
    it("should delete an existing trip successfully", async () => {
      const response = await request
        .delete(`/trips/${createdTripId}`)
        .expect(200)
      expect(response.body.message).toBe(
        `Trip ${createdTripId} deleted successfully`
      )
    })

    it("should return a 404 error when trying to delete the same trip again", async () => {
      const response = await request
        .delete(`/trips/${createdTripId}`)
        .expect(404)
      expect(response.body.message).toBe(
        `Trip with ID ${createdTripId} not found`
      )
    })
  })
})
