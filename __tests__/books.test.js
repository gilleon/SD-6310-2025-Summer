import request from "supertest";
import app from "../app.js";
import { jest } from "@jest/globals";
import { getBooks } from "../controllers/book-journal/bookController.js";
import { getBookReactions } from "../controllers/book-journal/reviewController.js";

// Test data factories
const createMockBook = (overrides = {}) => ({
  id: 1,
  title: "Book 1",
  author: "Author 1",
  genre: "fiction",
  average_rating: 4.5,
  ...overrides
});

const createMockReaction = (overrides = {}) => ({
  name: "John Doe",
  rating: 5,
  emoji: "😍",
  notes: "Amazing book!",
  reading_status: "Finished",
  ...overrides
});

// Helper function for creating mock objects
const createMocks = (reqOverrides = {}, resOverrides = {}, dbOverrides = {}) => ({
  mockReq: { query: {}, params: {}, ...reqOverrides },
  mockRes: {
    json: jest.fn(),
    status: jest.fn().mockReturnThis(),
    ...resOverrides
  },
  mockDb: { any: jest.fn(), ...dbOverrides }
});

describe("GET /api/books/recommendations", () => {
  const testCases = [
    {
      name: "should return books in the given genre",
      endpoint: "/api/books/recommendations?genre=dystopian",
      expectedStatus: 200,
      expectedBodyMatcher: [
        expect.objectContaining({ genre: "dystopian" }),
        expect.objectContaining({ genre: "dystopian" })
      ]
    },
    {
      name: "should return empty array for unknown genre",
      endpoint: "/api/books/recommendations?genre=nonexistent",
      expectedStatus: 200,
      expectedBodyMatcher: []
    },
    {
      name: "should return empty array for numeric genre",
      endpoint: "/api/books/recommendations?genre=1234",
      expectedStatus: 200,
      expectedBodyMatcher: []
    }
  ];

  testCases.forEach(({ name, endpoint, expectedStatus, expectedBodyMatcher }) => {
    test(name, async () => {
      const res = await request(app).get(endpoint);
      expect(res.statusCode).toBe(expectedStatus);
      expect(res.body).toEqual(expectedBodyMatcher);
    });
  });

  test("should return 400 if genre query is missing", async () => {
    const res = await request(app).get("/api/books/recommendations");
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error", "Genre is required");
  });
});

describe("getBooks controller function", () => {
  let mocks;

  beforeEach(() => {
    mocks = createMocks();
  });

  const testScenarios = [
    {
      name: "should return all books with no filters",
      setup: () => {
        const mockBooks = [createMockBook(), createMockBook({ id: 2, genre: "mystery", average_rating: 3.8 })];
        mocks.mockDb.any.mockResolvedValue(mockBooks);
        return { expectedData: mockBooks, expectedParams: [] };
      },
      queryCheck: "SELECT b.*, COALESCE(AVG(r.rating), 0) as average_rating"
    },
    {
      name: "should filter books by genre",
      setup: () => {
        mocks.mockReq.query.genre = "fiction";
        const mockBooks = [createMockBook()];
        mocks.mockDb.any.mockResolvedValue(mockBooks);
        return { expectedData: mockBooks, expectedParams: ["fiction"] };
      },
      queryCheck: "WHERE LOWER(b.genre) = LOWER($1)"
    },
    {
      name: "should filter books by minimum rating",
      setup: () => {
        mocks.mockReq.query.minimumRating = "4.0";
        const mockBooks = [createMockBook()];
        mocks.mockDb.any.mockResolvedValue(mockBooks);
        return { expectedData: mockBooks, expectedParams: [4.0] };
      },
      queryCheck: "HAVING COALESCE(AVG(r.rating), 0) >= $1"
    }
  ];

  testScenarios.forEach(({ name, setup, queryCheck }) => {
    test(name, async () => {
      const { expectedData, expectedParams } = setup();
      
      await getBooks(mocks.mockReq, mocks.mockRes, mocks.mockDb);

      expect(mocks.mockDb.any).toHaveBeenCalledWith(
        expect.stringContaining(queryCheck),
        expectedParams
      );
      expect(mocks.mockRes.json).toHaveBeenCalledWith(expectedData);
    });
  });

  test("should return empty array when no books match filters", async () => {
    mocks.mockReq.query.genre = "nonexistent";
    mocks.mockDb.any.mockResolvedValue([]);

    await getBooks(mocks.mockReq, mocks.mockRes, mocks.mockDb);

    expect(mocks.mockRes.json).toHaveBeenCalledWith([]);
  });

  test("should parse minimumRating as float", async () => {
    mocks.mockReq.query.minimumRating = "3.75";
    mocks.mockDb.any.mockResolvedValue([]);

    await getBooks(mocks.mockReq, mocks.mockRes, mocks.mockDb);

    expect(mocks.mockDb.any).toHaveBeenCalledWith(expect.any(String), [3.75]);
  });
});

describe("getBookReactions controller function", () => {
  let mocks;

  beforeEach(() => {
    mocks = createMocks();
  });

  const reactionTestCases = [
    {
      name: "should return reactions for a specific book",
      setup: () => {
        mocks.mockReq.params.bookId = "1";
        const mockReactions = [createMockReaction(), createMockReaction({ name: "Jane Smith", rating: 4, emoji: "👍" })];
        mocks.mockDb.any.mockResolvedValue(mockReactions);
        return mockReactions;
      },
      expectQuery: true
    },
    {
      name: "should return empty array when no reactions exist for book",
      setup: () => {
        mocks.mockReq.params.bookId = "999";
        mocks.mockDb.any.mockResolvedValue([]);
        return [];
      },
      expectQuery: false
    }
  ];

  reactionTestCases.forEach(({ name, setup, expectQuery }) => {
    test(name, async () => {
      const expectedData = setup();
      
      await getBookReactions(mocks.mockReq, mocks.mockRes, mocks.mockDb);

      if (expectQuery) {
        expect(mocks.mockDb.any).toHaveBeenCalledWith(
          expect.stringMatching(/SELECT.*readers\.name.*reviews\.rating.*WHERE.*book_id.*reading_status IS NOT NULL/s),
          [mocks.mockReq.params.bookId]
        );
      }
      expect(mocks.mockRes.json).toHaveBeenCalledWith(expectedData);
    });
  });

  test("should handle database errors gracefully", async () => {
    mocks.mockReq.params.bookId = "1";
    mocks.mockDb.any.mockRejectedValue(new Error("Connection failed"));

    await getBookReactions(mocks.mockReq, mocks.mockRes, mocks.mockDb);

    expect(mocks.mockRes.status).toHaveBeenCalledWith(500);
    expect(mocks.mockRes.json).toHaveBeenCalledWith({ error: "Connection failed" });
  });

  test("should filter by non-null reading status", async () => {
    mocks.mockReq.params.bookId = "1";
    const mockReactions = [createMockReaction({ reading_status: "In Progress" })];
    mocks.mockDb.any.mockResolvedValue(mockReactions);

    await getBookReactions(mocks.mockReq, mocks.mockRes, mocks.mockDb);

    expect(mocks.mockDb.any).toHaveBeenCalledWith(
      expect.stringContaining("reading_status IS NOT NULL"),
      ["1"]
    );
  });
});
