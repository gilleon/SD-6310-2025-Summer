import request from "supertest";
import { app, mockDb } from "./testApp.js";
import { describe, it, expect, beforeEach, jest } from "@jest/globals";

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
