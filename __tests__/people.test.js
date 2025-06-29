import { jest } from '@jest/globals';
import request from 'supertest';

jest.unstable_mockModule('../dbSetup.js', () => ({
  default: () => ({
    any: jest.fn().mockResolvedValue([
      {
        id: 1,
        name: "Mom",
        birthday: "1965-03-15",
        relationship: "family",
        notes: "Loves gardening and cooking"
      },
      {
        id: 2,
        name: "Dad", 
        birthday: "1963-07-22",
        relationship: "family",
        notes: "Into woodworking and golf"
      }
    ]),
    one: jest.fn(),
    none: jest.fn(),
    oneOrNone: jest.fn(),
  }),
}));

const app = (await import('../app.js')).default;
const { default: dbSetup } = await import('../dbSetup.js');
const mockDb = dbSetup();

describe("GET /api/people Endpoint", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("GET /api/people returns success status", async () => {
    const res = await request(app).get('/api/people');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('message');
    expect(res.body).toHaveProperty('people');
    
    // no search still works
    expect(mockDb.any).toHaveBeenCalledWith('SELECT * FROM people ORDER BY name', []);
  });

  test("GET /api/people with search parameter calls correct SQL", async () => {
    const res = await request(app).get('/api/people?search=mom');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('message');
    expect(res.body).toHaveProperty('people');
    
    // new search functionality works
    expect(mockDb.any).toHaveBeenCalledWith(
      'SELECT * FROM people WHERE LOWER(name) LIKE $1 ORDER BY name', 
      ['%mom%']
    );
  });

  test("Search parameter is case-insensitive", async () => {
    const res = await request(app).get('/api/people?search=MOM');
    expect(res.status).toBe(200);
    
    // lowercase conversion works
    expect(mockDb.any).toHaveBeenCalledWith(
      'SELECT * FROM people WHERE LOWER(name) LIKE $1 ORDER BY name', 
      ['%mom%']
    );
  });
});