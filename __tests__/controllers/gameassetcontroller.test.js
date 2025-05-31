import request from "supertest";

import app from "../../app.js";

test('get /api/gameassets returns 200', () => {
    return request(app)
    .get('/api/gameassets')
    .expect(200)
})

test('get /api/gameassets returns an array of assets', () => {
    return request(app)
    .get('/api/gameassets')
    .expect((res) => {
        expect(res.body.assets).toBeInstanceOf(Array)
    }
    )
})