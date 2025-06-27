import request from "supertest";
import { app, mockDb } from "./testApp.js";
import { describe, it, expect, beforeEach, jest } from "@jest/globals";

describe("PATCH /gear/:id price_per_day validation", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns 400 if price_per_day is not a number", async () => {
    const response = await request(app).patch("/gear/1").send({
      price_per_day: "not-a-number",
    });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe("price_per_day must be a number");
    expect(mockDb.none).not.toHaveBeenCalled();
  });

  it("successfully updates with valid price_per_day", async () => {
    mockDb.none.mockResolvedValueOnce(); // Simulate DB update success

    const response = await request(app).patch("/gear/1").send({
      price_per_day: 25,
    });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Gear updated successfully");
    expect(mockDb.none).toHaveBeenCalledWith(expect.any(String), [
      undefined, // title
      undefined, // description
      25, // price_per_day
      "1", // id from params
    ]);
  });
});
