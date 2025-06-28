import app from "../app.js";
import request from "supertest";

describe("POST /api/events Error Handling", () => {
  
  it("Should return error_code for validation errors", async () => {
    const res = await request(app)
      .post("/api/events")
      .send({});
    
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('message');
    expect(res.body).toHaveProperty('error_code');
    expect(res.body.error_code).toBe('MISSING_INPUT');
  });

  it("Should return error_code for invalid event_type", async () => {
    const res = await request(app)
      .post("/api/events")
      .send({
        name: "Test Event",
        event_type: "invalid_type"
      });
    
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('message');
    expect(res.body).toHaveProperty('error_code');
    expect(res.body.error_code).toBe('INVALID_INPUT');
  });

  it("Should include error_code in server errors", async () => {
    const res = await request(app)
      .post("/api/events")
      .send({
        name: "Test Event",
        event_type: "holiday"
      });
    
    if (res.status === 500) {
      expect(res.body).toHaveProperty('message');
      expect(res.body).toHaveProperty('error_code');
      expect(res.body.error_code).toBe('SERVER_ERROR');
    }
  });
});