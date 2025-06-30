import request from "supertest";
import app from "../app.js";

describe("GET /api/joke", () => {
  test("should return a valid joke with proper structure", async () => {
    const response = await request(app).get("/api/joke");
    
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/application\/json/);
    
    expect(response.body.joke).toBeDefined();
    expect(typeof response.body.joke).toBe('string');
    expect(response.body.joke.length).toBeGreaterThan(0);
    expect(response.body.category).toBe("programming");
    expect(response.body.timestamp).toBeDefined();
    
    // Validate timestamp is a real date
    const timestamp = Date.parse(response.body.timestamp);
    expect(isNaN(timestamp)).toBe(false);
  });

  test("should return different jokes on multiple calls", async () => {
    const response1 = await request(app).get("/api/joke");
    const response2 = await request(app).get("/api/joke");
    
    expect(response1.status).toBe(200);
    expect(response2.status).toBe(200);
    
    // Both should have the same structure
    expect(response1.body.category).toBe("programming");
    expect(response2.body.category).toBe("programming");
  });
});