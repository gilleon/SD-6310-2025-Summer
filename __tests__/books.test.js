import request from "supertest";
import app from "../app.js";
import { jest } from "@jest/globals";
import { getBooks } from "../controllers/book-journal/bookController.js";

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

describe("getBooks controller function", () => {
  let mockReq, mockRes, mockDb;

  beforeEach(() => {
    mockReq = {
      query: {}
    };
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };
    mockDb = {
      any: jest.fn()
    };
  });

  test("should return all books with no filters", async () => {
    const mockBooks = [
      { id: 1, title: "Book 1", author: "Author 1", genre: "fiction", average_rating: 4.5 },
      { id: 2, title: "Book 2", author: "Author 2", genre: "mystery", average_rating: 3.8 }
    ];
    
    mockDb.any.mockResolvedValue(mockBooks);

    await getBooks(mockReq, mockRes, mockDb);

    expect(mockDb.any).toHaveBeenCalledWith(
      expect.stringContaining("SELECT b.*, COALESCE(AVG(r.rating), 0) as average_rating"),
      []
    );
    expect(mockRes.json).toHaveBeenCalledWith(mockBooks);
  });

  test("should filter books by genre", async () => {
    mockReq.query.genre = "fiction";
    const mockBooks = [
      { id: 1, title: "Book 1", author: "Author 1", genre: "fiction", average_rating: 4.5 }
    ];
    
    mockDb.any.mockResolvedValue(mockBooks);

    await getBooks(mockReq, mockRes, mockDb);

    expect(mockDb.any).toHaveBeenCalledWith(
      expect.stringContaining("WHERE LOWER(b.genre) = LOWER($1)"),
      ["fiction"]
    );
    expect(mockRes.json).toHaveBeenCalledWith(mockBooks);
  });

  test("should filter books by minimum rating", async () => {
    mockReq.query.minimumRating = "4.0";
    const mockBooks = [
      { id: 1, title: "Book 1", author: "Author 1", genre: "fiction", average_rating: 4.5 }
    ];
    
    mockDb.any.mockResolvedValue(mockBooks);

    await getBooks(mockReq, mockRes, mockDb);

    expect(mockDb.any).toHaveBeenCalledWith(
      expect.stringContaining("HAVING COALESCE(AVG(r.rating), 0) >= $1"),
      [4.0]
    );
    expect(mockRes.json).toHaveBeenCalledWith(mockBooks);
  });

  test("should return empty array when no books match filters", async () => {
    mockReq.query.genre = "nonexistent";
    mockDb.any.mockResolvedValue([]);

    await getBooks(mockReq, mockRes, mockDb);

    expect(mockRes.json).toHaveBeenCalledWith([]);
  });

  test("should parse minimumRating as float", async () => {
    mockReq.query.minimumRating = "3.75";
    mockDb.any.mockResolvedValue([]);

    await getBooks(mockReq, mockRes, mockDb);

    expect(mockDb.any).toHaveBeenCalledWith(
      expect.any(String),
      [3.75]
    );
  });
});
