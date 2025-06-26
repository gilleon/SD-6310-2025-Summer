import request from 'supertest';
import app from '../app.js';

describe('some endpoints return 200', () => {
    for (const endpoint of [ '/users', "/", "/listings"]) {
        test(`get ${endpoint} returns 200`, () => {
            return request(app)
                .get(endpoint)
                .expect(200);
        });
    }
}
)