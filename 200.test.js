import request from "supertest";
import app from "./app.js";

// Skip tests if no database connection is available (CI environment)
const skipIfNoDB = process.env.NODE_ENV === 'test' && !process.env.DATABASE_URL ? test.skip : test;

describe("some endpoints return 200", () => {
  for (const endpoint of ["/users", "/", "/listings"]) {
    try {
      skipIfNoDB(`get ${endpoint} returns 200`, () => {
        return request(app).get(endpoint).expect(200);
      });
    } catch (error) {
      console.error(`Error testing ${endpoint}:`, error);
    }
  }
});
