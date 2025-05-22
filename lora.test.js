import request from "supertest";

import app from "./app.js";

test('get /api/fortune-cookie returns 200', ()=>{
    request(app)
        .get('/api/fortune-cookie')
        .expect(200)
        .expect((response) => {
            expect(typeof response.body.luckNumber).toBe('number');
        })
})