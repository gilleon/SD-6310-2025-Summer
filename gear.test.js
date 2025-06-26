import app from "./app.js";
import request from "supertest";

describe("POST /gear trim inputs", () => {
  it("trim whitespaces on strings", async () => {
    const payload = {
      owner_id: 1,
      title: "  Tent  ",
      description: "  A nice camping tent  ",
      price_per_day: 25,
      city: "  Boulder  ",
      state: "  CO  ",
      zip: "  80301  ",
    };
    const response = await request(app).post("/gear").send(payload);

    expect(response.status).toBe(201);
    const gear = response.body[0];

    expect(gear.title).toBe("Tent");
    expect(gear.description).toBe("A nice camping tent");
    expect(gear.city).toBe("Boulder");
    expect(gear.state).toBe("CO");
    expect(gear.zip).toBe("80301");
  });
});
