import request from "supertest";

import app from "../../app.js";

test('get /api/games/0 returns 200', () => {
  return request(app)
    .get('/api/games/0')
    .expect(200)
})

test('get /api/games/0 returns secret game', () => {
  return request(app)
    .get('/api/games/0')
    .expect((res) => {
      expect(res.body.game).toEqual("Secret")
    }
    )
})