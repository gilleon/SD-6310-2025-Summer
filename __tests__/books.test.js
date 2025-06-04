import request from "supertest";

import app from "../app.js";

describe("GET /api/books/recommendations", () => {
  test("should return books in the given genre", async () => {
    const res = await request(app).get(
      "/api/books/recommendations?genre=dystopian"
    );
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    res.body.forEach(book => {
      expect(book.genre.toLowerCase()).toBe("dystopian");
    });
  });

  test("should return empty array for unknown genre", async () => {
    const res = await request(app).get(
      "/api/books/recommendations?genre=nonexistent"
    );
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });

  test("should return 400 if genre query is missing", async () => {
    const res = await request(app).get("/api/books/recommendations");
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error", "Genre query parameter is required");
  });

  test("should return empty array for numeric genre", async () => {
    const res = await request(app).get("/api/books/recommendations?genre=1234");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });
});