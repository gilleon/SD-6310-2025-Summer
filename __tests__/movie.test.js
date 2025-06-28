import { jest } from "@jest/globals";
import request from "supertest";

const moviesData = [
  { id: 1, title: "Inception", release_year: 2010, genre: "Science Fiction" },
  { id: 2, title: "The Godfather", release_year: 1972, genre: "Crime" },
  { id: 3, title: "Pulp Fiction", release_year: 1994, genre: "Crime" },
  { id: 5, title: "The Matrix", release_year: 1999, genre: "Science Fiction" },
  { id: 7, title: "Milo and Otis", release_year: 1986, genre: "Adventure" },
];

const mockDb = {
  any: jest.fn().mockResolvedValue(moviesData),
};

jest.unstable_mockModule("../dbSetup.js", () => ({
  default: () => mockDb,
}));

const app = (await import("../app.js")).default;

describe("Movie endpoint tests", () => {
  it("should return 200 response", async () => {
    const response = await request(app).get("/movies");
    expect(response.status).toBe(200);
  });

  it("should return a list of movies", async () => {
    const response = await request(app).get("/movies");
    const movies = response.body;
    expect(movies).toEqual(moviesData);
  });
});
