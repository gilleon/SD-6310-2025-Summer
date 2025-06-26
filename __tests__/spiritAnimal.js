import request from 'supertest';
import app from '../app.js';

describe("GET /api/spirit-animal", () => {
  it("should return 200 and a valid spirit animal with a message", async () => {
    const animals = [
      "otter",
      "sloth",
      "red panda",
      "raven",
      "capybara",
      "honey badger",
      "koala",
      "octopus",
      "fox",
      "pangolin",
      "black panther"
    ];

    const response = await request(app).get("/api/spirit-animal");

    expect(response.status).toBe(200);
    expect(typeof response.body).toBe("object");

    const { spiritAnimal, message } = response.body;

    expect(animals).toContain(spiritAnimal);
    expect(message).toBe(`You are a ${spiritAnimal}!`);
  });
});