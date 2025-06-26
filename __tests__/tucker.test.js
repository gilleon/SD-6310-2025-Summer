// __tests__/joke.test.js
import app from '../app.js';
import request from 'supertest';

describe('/api/joke → concise, non‐redundant tests', () => {
  test('GET /api/joke returns a valid programming‐joke object', async () => {
    const { statusCode, body } = await request(app).get('/api/joke');
    
    // 1) Check status code only once (instead of repeating in multiple tests)
    expect(statusCode).toBe(200);
    
    // 2) Use toMatchObject() to verify the response shape in a single assertion.
    //    This replaces multiple expect(...).toHaveProperty(...) calls.
    expect(body).toMatchObject({
      joke: expect.any(String),         // Ensures “joke” exists and is a string
      category: 'programming',          // Verifies “category” exactly matches "programming"
      timestamp: expect.any(String),    // Confirms “timestamp” exists and is a string
    });
    
    // 3) Ensure the “joke” string is not empty. 
    //    This covers the original length‐check and type‐check more succinctly.
    expect(body.joke.length).toBeGreaterThan(0);

    // 4) Validate that the timestamp is a properly formatted ISO string.
    //    Rather than re‐testing status code or type, we focus on value correctness.
    //    If new Date(...) throws, the test fails immediately.
    expect(() => new Date(body.timestamp).toISOString()).not.toThrow();
    // Confirm round‐trip: parsed date matches the original timestamp exactly.
    expect(new Date(body.timestamp).toISOString()).toBe(body.timestamp);
  });
});

// -------------------------------------
// Original test structure for reference
// -------------------------------------

// import app from './app.js';
// import request from 'supertest';

// describe('/api/joke endpoint', () => {
//   test('GET /api/joke should return a programming joke', async () => {
//     const response = await request(app).get('/api/joke');
    
//     expect(response.statusCode).toBe(200);
//     expect(response.body).toHaveProperty('joke');
//     expect(response.body).toHaveProperty('category', 'programming');
//     expect(response.body).toHaveProperty('timestamp');
//     expect(typeof response.body.joke).toBe('string');
//     expect(response.body.joke.length).toBeGreaterThan(0);
//   });

//   test('GET /api/joke should return valid response structure on multiple calls', async () => {
//     const response1 = await request(app).get('/api/joke');
//     const response2 = await request(app).get('/api/joke');
    
//     expect(response1.statusCode).toBe(200);
//     expect(response2.statusCode).toBe(200);
//     expect(typeof response1.body.joke).toBe('string');
//     expect(typeof response2.body.joke).toBe('string');
//   });
// });