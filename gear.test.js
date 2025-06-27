import request from "supertest";
import { app, mockDb } from "./testApp.js";
import { describe, it, expect, beforeEach, jest } from "@jest/globals";



describe("PATCH /gear/:id price_per_day validation", () => {
  it("returns 400 if price_per_day is not a number", async () => {
    const response = await request(app).patch("/gear/1").send({
      price_per_day: "not-a-number",
    });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe("price_per_day must be a number");
    expect(mockDb.none).not.toHaveBeenCalled();
  });

  it("successfully updates with valid price_per_day", async () => {
    mockDb.none.mockResolvedValueOnce();

    const response = await request(app).patch("/gear/1").send({
      price_per_day: 25,
    });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Gear updated successfully");
    expect(mockDb.none).toHaveBeenCalledWith(expect.any(String), [
      undefined,
      undefined,
      25,
      "1",
    ]);
    
describe("POST /gear trims inputs", () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("trims whitespaces on string inputs", async () => {
    const payload = {
      owner_id: 1,
      title: "  Tent  ",
      description: "  A nice camping tent  ",
      price_per_day: 25,
      city: "  Boulder  ",
      state: "  CO  ",
      zip: "  80301  ",
    };

    const expectedSanitized = {
      owner_id: 1,
      title: "Tent",
      description: "A nice camping tent",
      price_per_day: 25,
      city: "Boulder",
      state: "CO",
      zip: "80301",
    };

    mockDb.one.mockResolvedValueOnce(expectedSanitized);

    const response = await request(app).post("/gear").send(payload);

    expect(response.status).toBe(201);
    const gear = response.body[0];

    expect(mockDb.one).toHaveBeenCalledWith(expect.any(String), [
      expectedSanitized.owner_id,
      expectedSanitized.title,
      expectedSanitized.description,
      expectedSanitized.price_per_day,
      expectedSanitized.city,
      expectedSanitized.state,
      expectedSanitized.zip,
    ]);

    expect(gear.title).toBe("Tent");
    expect(gear.description).toBe("A nice camping tent");
    expect(gear.city).toBe("Boulder");
    expect(gear.state).toBe("CO");
    expect(gear.zip).toBe("80301");

  });
});
