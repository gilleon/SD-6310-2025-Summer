import app from "./app.js";
import jest from "jest-mock";
import request from "supertest";

describe("get /api/quote", () => {
  test("should return a quote with correct structure", async () => {
    const response = await request(app)
      .get("/api/quote")
      .expect(200)
      .expect("Content-Type", /json/);

    expect(response.body).toHaveProperty("message");
    expect(response.body).toHaveProperty("quote");
    expect(response.body.message).toBe("Random Dev quote:");
    expect(typeof response.body.quote).toBe("string");
  });

  test("should return different quotes on multiple calls", async () => {
    const mathRandomSpy = jest
      .spyOn(Math, "random")
      .mockImplementationOnce(() => 0.1)
      .mockImplementationOnce(() => 0.9);
    const quotes = new Set();

    const response = await request(app).get("/api/quote");
    quotes.add(response.body.quote);
    const response2 = await request(app).get("/api/quote");
    quotes.add(response2.body.quote);

    expect(quotes.size).toBeGreaterThan(1);

    mathRandomSpy.mockRestore();
  });

  test("should return one of the predefined quotes", async () => {
    const expectedQuotes = [
      "Code is like humor. When you have to explain it, it's bad.",
      "There are only two hard things in computer science: cache invalidation and naming things.",
      "In the end, software is about people.",
      "The best way to predict the future is to invent it.",
      "Simplicity is the soul of efficiency.",
    ];

    const response = await request(app).get("/api/quote");

    expect(expectedQuotes).toContain(response.body.quote);
  });
});
