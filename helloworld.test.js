import request from "supertest";

import app from "./app.js";

test('get /hello-world returns 200', ()=>{
    request(app)
    .get('/hello-world')
    .expect(200)
})