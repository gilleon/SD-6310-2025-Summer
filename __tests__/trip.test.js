import { describe, it } from "@jest/globals"
import supertest from "supertest"
import app from "../app.js"

const request = supertest(app)
describe("Trip Routes - Integration Tests (Status Code Only)", () => {
  it("should return 200 for GET /api/trips", async () => {
    await request.get("/api/trips").expect(200)
  })

  it("should return 201 for POST /api/trips with valid data", async () => {
    const newTrip = {
      name: "Integration Test Trip",
      destination: "Test City",
      start_date: "2025-01-01",
      end_date: "2025-01-05",
    }
    await request.post("/api/trips").send(newTrip).expect(201)
  })

  it("should return 400 for POST /api/trips with missing data", async () => {
    const incompleteTrip = {
      name: "Incomplete Trip",
    }
    await request.post("/api/trips").send(incompleteTrip).expect(400)
  })

  it("should return 200 for PUT /api/trips/:id with valid data and existing ID", async () => {
    const existingId = 1
    const updates = {
      name: "Updated Integration Trip",
      destination: "Updated City",
      start_date: "2025-02-01",
      end_date: "2025-02-05",
    }
    await request.put(`/api/trips/${existingId}`).send(updates).expect(200)
  })

  it("should return 404 for PUT /api/trips/:id with non-existent ID", async () => {
    const nonExistentId = 99999
    const updates = {
      name: "Non-existent Trip",
      destination: "Nowhere",
      start_date: "2025-03-01",
      end_date: "2025-03-05",
    }
    await request.put(`/api/trips/${nonExistentId}`).send(updates).expect(404)
  })

  it("should return 200 for DELETE /api/trips/:id with existing ID", async () => {
    const existingId = 2
    await request.delete(`/api/trips/${existingId}`).expect(200)
  })

  it("should return 404 for DELETE /api/trips/:id with non-existent ID", async () => {
    const nonExistentId = 99998
    await request.delete(`/api/trips/${nonExistentId}`).expect(404)
  })
})
