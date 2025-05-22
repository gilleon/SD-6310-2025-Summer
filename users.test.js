import app from "./app.js";
import request from "supertest";

describe('/users endpoints', () => {
    test('get /users returns 200', () => {
        return request(app)
            .get('/users')
            .expect(200);
    });

    test('get /users returns json', () => {
        return request(app)
            .get('/users')
            .expect('Content-Type', /json/);
    })

    test('get /users returns a list of users', () => {
        return request(app)
            .get('/users')
            .expect((res) => {
                    expect(res.body[0].id).toEqual(1)
                }
            )
    })

})

test('all endpoints return 200', () => {
    for (const endpoint of ['/confirm-teapot', '/users', '/hello-world']) {
        request(app)
            .get(endpoint)
            .expect(200);
    }
}
)
