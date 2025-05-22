import request from "supertest";

import app from "./app.js";

test('get /api/game returns 200', ()=>{
    return request(app)
    .get('/api/game')
    .expect(200)
})

test('get /api/game returns secret game', () => {
    return request(app)
    .get('/api/game')
    .expect((res) => {
        expect(res.body.game).toEqual("Secret")
    }
    )
})