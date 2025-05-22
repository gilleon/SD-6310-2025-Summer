import app from "./app.js";
import request from "supertest";

test('should return different quotes on multiple calls', async () => {
  const quotes = new Set();
  
  for (let i = 0; i < 10; i++) {
    const response = await request(app).get('/api/quote');
    quotes.add(response.body.quote);
  }

  expect(quotes.size).toBeGreaterThan(1);
});