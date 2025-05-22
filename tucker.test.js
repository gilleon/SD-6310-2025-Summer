import app from './app.js';
import request from 'supertest';

describe('/api/spirit-animal endpoints', () => {
  test('GET /api/spirit-animal should return a random spirit animal', async () => {
    const response = await request(app).get('/api/spirit-animal');
    
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('spiritAnimal');
    expect(response.body).toHaveProperty('message');
    expect(response.body.spiritAnimal).toMatch(/otter|sloth|red panda|raven|capybara|honey badger|koala|octopus|fox|pangolin/);
    expect(response.body.message).toBe(`You are a ${response.body.spiritAnimal}!`);
  });
});