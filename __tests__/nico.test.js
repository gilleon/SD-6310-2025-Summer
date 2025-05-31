import app from "../app.js";
import request from "supertest";
import jest from "jest-mock";

describe('Quote API Endpoint', () => {
  const expectedQuotes = [
    "Code is like humor. When you have to explain it, it's bad.",
    "There are only two hard things in computer science: cache invalidation and naming things.",
    "In the end, software is about people.",
    "The best way to predict the future is to invent it.",
    "Simplicity is the soul of efficiency.",
  ];

  describe('GET /api/quote', () => {
    test('should return a quote with correct structure and content', async () => {
      const response = await request(app)
        .get('/api/quote')
        .expect(200)
        .expect('Content-Type', /json/);

      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('quote');
      expect(response.body.message).toBe('Random Dev quote:');
      expect(typeof response.body.quote).toBe('string');
      
      expect(expectedQuotes).toContain(response.body.quote);
      expect(response.body.quote.length).toBeGreaterThan(0);
    });

    test('should return different quotes when Math.random produces different values', async () => {
      const mathRandomSpy = jest.spyOn(Math, 'random');
      
      mathRandomSpy.mockReturnValueOnce(0.0);
      const response1 = await request(app).get('/api/quote');
      
      mathRandomSpy.mockReturnValueOnce(0.99);
      const response2 = await request(app).get('/api/quote');

      expect(response1.body.quote).toBe(expectedQuotes[0]);
      expect(response2.body.quote).toBe(expectedQuotes[4]);
      expect(response1.body.quote).not.toBe(response2.body.quote);

      mathRandomSpy.mockRestore();
    });

    test('should handle edge cases for random selection', async () => {
      const mathRandomSpy = jest.spyOn(Math, 'random');
      
      const testCases = [
        { randomValue: 0.0, expectedIndex: 0 },
        { randomValue: 0.199, expectedIndex: 0 }, 
        { randomValue: 0.2, expectedIndex: 1 },
        { randomValue: 0.999, expectedIndex: 4 }
      ];

      for (const { randomValue, expectedIndex } of testCases) {
        mathRandomSpy.mockReturnValueOnce(randomValue);
        const response = await request(app).get('/api/quote');
        expect(response.body.quote).toBe(expectedQuotes[expectedIndex]);
      }

      mathRandomSpy.mockRestore();
    });

    test('should always return one of the predefined quotes', async () => {

      const responses = await Promise.all([
        request(app).get('/api/quote'),
        request(app).get('/api/quote'),
        request(app).get('/api/quote'),
        request(app).get('/api/quote'),
        request(app).get('/api/quote')
      ]);

      responses.forEach(response => {
        expect(response.status).toBe(200);
        expect(expectedQuotes).toContain(response.body.quote);
      });
    });

    test('should maintain consistent response format across multiple calls', async () => {
      const response = await request(app).get('/api/quote');
      
      expect(response.body).toMatchObject({
        message: 'Random Dev quote:',
        quote: expect.any(String)
      });
      

      expect(Object.keys(response.body)).toEqual(['message', 'quote']);
    });
  });

  describe('Error handling', () => {
    test('should handle invalid routes gracefully', async () => {
      await request(app)
        .get('/api/quotes')
        .expect(404);
    });
  });
});