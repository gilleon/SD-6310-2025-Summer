import { jest } from '@jest/globals';
import request from 'supertest';
import { RESPONSE_CODES } from '../utils/constants.js';

jest.unstable_mockModule('../dbSetup.js', () => ({
  default: () => ({
    any: jest.fn().mockResolvedValue([
      {
        id: 1,
        title: "Eat Pizza",
        description: "Pizza is delicious you better not deny",
        tripId: 1,
        created_date: "2024-01-01T12:00:00.000Z",
        updated_date: "2024-01-01T12:00:00.000Z",
      },
    ]),
    one: jest.fn(),
    none: jest.fn(),
    oneOrNone: jest.fn(),
  }),
}));

const app = (await import('../app.js')).default;

describe("GET /api/trips Endpoint", () => {
  test("GET /api/trips returns success status", async () => {
    const res = await request(app).get('/api/trips');
    expect(res.status).toBe(RESPONSE_CODES.SUCCESS);
  });

  test("GET /api/trips/:id/activities returns success status", async () => {
    const res = await request(app).get('/api/trips/1/activities');
    expect(res.status).toBe(RESPONSE_CODES.SUCCESS);
  });
});