import app from "./app.js";
import request from "supertest";
describe("PATCH /gear/:id price_per_day validation", () => {
  it("returns 400 if price_per_day is not a number", async () => {
    const response = await request(app).patch("/gear/1").send({
      price_per_day: "not-a-number",
    });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe("price_per_day must be a number");
  });

  it("successfully updates with valid price_per_day", async () => {
    const response = await request(app).patch("/gear/1").send({
      price_per_day: 25,
    });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Gear updated successfully");
  });
});
