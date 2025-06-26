import request from "supertest";
import app from "../app.js";

describe("GET /api/books/recommendations", () => {
  test("should return books in the given genre", async () => {
    const res = await request(app).get(
      "/api/books/recommendations?genre=dystopian"
    );
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([
      expect.objectContaining({ genre: "dystopian" }),
      expect.objectContaining({ genre: "dystopian" }),
    ]);
    expect(res.body[0].genre).toBe("dystopian");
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
    expect(res.body).toHaveProperty("error", "Genre is required");
  });

  test("should return empty array for numeric genre", async () => {
    const res = await request(app).get("/api/books/recommendations?genre=1234");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });
});

describe('GET /api/books', () => {
  
  test('should return all books with average ratings', async () => {
    const response = await request(app)
      .get('/api/books')
      .expect(200);
    
    expect(Array.isArray(response.body)).toBe(true);
    if (response.body.length > 0) {
      expect(response.body[0]).toHaveProperty('id');
      expect(response.body[0]).toHaveProperty('title');
      expect(response.body[0]).toHaveProperty('author');
      expect(response.body[0]).toHaveProperty('genre');
      expect(response.body[0]).toHaveProperty('average_rating');
    }
  });

  test('should filter books by genre (case insensitive)', async () => {
    const response = await request(app)
      .get('/api/books?genre=fiction')
      .expect(200);
    
    expect(Array.isArray(response.body)).toBe(true);
    response.body.forEach(book => {
      expect(book.genre.toLowerCase()).toBe('fiction');
    });
  });

  test('should filter books by minimum rating', async () => {
    const response = await request(app)
      .get('/api/books?minimumRating=3.0')
      .expect(200);
    
    expect(Array.isArray(response.body)).toBe(true);
    response.body.forEach(book => {
      expect(parseFloat(book.average_rating)).toBeGreaterThanOrEqual(3.0);
    });
  });

  test('should filter books by both genre and minimum rating', async () => {
    const response = await request(app)
      .get('/api/books?genre=Fiction&minimumRating=3.5')
      .expect(200);
    
    expect(Array.isArray(response.body)).toBe(true);
    response.body.forEach(book => {
      expect(book.genre.toLowerCase()).toBe('fiction');
      expect(parseFloat(book.average_rating)).toBeGreaterThanOrEqual(3.5);
    });
  });

});