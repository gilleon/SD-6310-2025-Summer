import app from "./app.js";
import request from "supertest";

describe('get /api/quote', () => {
  test('should return a quote with correct structure', async () => {
    const response = await request(app)
      .get('/api/quote')
      .expect(200)
      .expect('Content-Type', /json/);

    expect(response.body).toHaveProperty('message');
    expect(response.body).toHaveProperty('quote');
    expect(response.body.message).toBe('Your developer quote:');
    expect(typeof response.body.quote).toBe('string');
  });

  test('should return different quotes on multiple calls', async () => {
    const quotes = new Set();
    
    for (let i = 0; i < 10; i++) {
      const response = await request(app).get('/api/quote');
      quotes.add(response.body.quote);
    }

    expect(quotes.size).toBeGreaterThan(1);
  });

  test('should return one of the predefined quotes', async () => {
    const expectedQuotes = [
      "Code is like humor. When you have to explain it, it's bad.",
      "There are only two hard things in computer science: cache invalidation and naming things.",
      "In the end, software is about people.",
      "The best way to predict the future is to invent it.",
      "Simplicity is the soul of efficiency.",
    ];

    const response = await request(app)
      .get('/api/quote');

    expect(expectedQuotes).toContain(response.body.quote);
  });
});