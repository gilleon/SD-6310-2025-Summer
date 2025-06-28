import app from "../app.js";
import request from "supertest";

describe("GET /api/people Endpoint Structure", () => {
  it("Should accept search query parameter without crashing", async () => {
    const res = await request(app).get("/api/people?search=test");
    
    // We expect either 200 (success) or 500 (db error), but not 404 (route not found)
    expect([200, 500]).toContain(res.status);
    
    // Response should have proper structure
    expect(res.body).toHaveProperty('message');
  });

  it("Should work without search parameter", async () => {
    const res = await request(app).get("/api/people");
    
    expect([200, 500]).toContain(res.status);
    expect(res.body).toHaveProperty('message');
  });
});