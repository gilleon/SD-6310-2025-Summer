// tests/users/userIntegration.test.js
import request from 'supertest';
import app from '../../app.js';
import db from '../../dbSetup.js';

// Skip tests if no database connection is available (CI environment)
const skipIfNoDB = process.env.NODE_ENV === 'test' && !process.env.DATABASE_URL ? describe.skip : describe;

skipIfNoDB('User API - End-to-End Integration Tests', () => {
    let testUserId;

    beforeEach(async () => {
        await db.none('DELETE FROM users WHERE email LIKE $1', ['test%@example.com']);
    });

    afterEach(async () => {
        if (testUserId) {
            await db.none('DELETE FROM users WHERE id = $1', [testUserId]);
        }
        await db.none('DELETE FROM users WHERE email LIKE $1', ['test%@example.com']);
    });

    afterAll(async () => {
        if (db.$pool) {
            await db.$pool.end();
        }
    });

    test('should create, read, update, and delete user', async () => {
        const userData = {
            name: 'Test User',
            email: 'test@example.com',
            role: 'user'
        };

        const createResponse = await request(app)
            .post('/api/users')
            .send(userData)
            .expect(201);

        expect(createResponse.body.message).toBe('User Created');
        expect(createResponse.body.user.name).toBe(userData.name);
        expect(createResponse.body.user.email).toBe(userData.email);
        
        testUserId = createResponse.body.user.id;

        const readResponse = await request(app)
            .get(`/api/users/${testUserId}`)
            .expect(200);

        expect(readResponse.body.message).toBe('User Retrieved');
        expect(readResponse.body.user.id).toBe(testUserId);
        expect(readResponse.body.user.task_statistics).toBeDefined();

        const updateData = {
            name: 'Updated Test User',
            email: 'updated@example.com',
            role: 'admin'
        };

        const updateResponse = await request(app)
            .put(`/api/users/${testUserId}`)
            .send(updateData)
            .expect(200);

        expect(updateResponse.body.message).toBe('User Updated');
        expect(updateResponse.body.user.name).toBe(updateData.name);

        const partialUpdate = { name: 'Partially Updated' };

        const patchResponse = await request(app)
            .patch(`/api/users/${testUserId}`)
            .send(partialUpdate)
            .expect(200);

        expect(patchResponse.body.user.name).toBe('Partially Updated');
        expect(patchResponse.body.user.email).toBe(updateData.email);

        const deleteResponse = await request(app)
            .delete(`/api/users/${testUserId}`)
            .expect(200);

        expect(deleteResponse.body.message).toBe('User Deleted');
        
        testUserId = null;

        await request(app)
            .get(`/api/users/${deleteResponse.body.user.id}`)
            .expect(400);
    });

    test('should handle pagination correctly', async () => {
        const users = [];
        for (let i = 0; i < 5; i++) {
            const response = await request(app)
                .post('/api/users')
                .send({
                    name: `Test User ${i}`,
                    email: `test${i}@example.com`,
                    role: 'user'
                })
                .expect(201);
            
            users.push(response.body.user.id);
        }

        const paginatedResponse = await request(app)
            .get('/api/users?limit=3&offset=0')
            .expect(200);

        expect(paginatedResponse.body.users.length).toBeLessThanOrEqual(3);
        expect(paginatedResponse.body.pagination).toBeDefined();
        expect(paginatedResponse.body.pagination.limit).toBe(3);
        expect(paginatedResponse.body.pagination.offset).toBe(0);

        for (const userId of users) {
            await db.none('DELETE FROM users WHERE id = $1', [userId]);
        }
    });

    test('should validate business rules', async () => {
        const userData = {
            name: 'Test User',
            email: 'duplicate@example.com',
            role: 'user'
        };

        const firstResponse = await request(app)
            .post('/api/users')
            .send(userData)
            .expect(201);

        testUserId = firstResponse.body.user.id;

        await request(app)
            .post('/api/users')
            .send(userData)
            .expect(400);

        await request(app)
            .post('/api/users')
            .send({
                name: 'Test User',
                email: 'invalid-email',
                role: 'user'
            })
            .expect(400);

        await request(app)
            .post('/api/users')
            .send({
                name: 'Test User'
            })
            .expect(400);
    });
});