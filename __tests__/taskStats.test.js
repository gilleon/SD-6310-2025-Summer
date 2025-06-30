import request from 'supertest';
import app from '../app.js';

describe('Task Stats API', () => {
    test('GET /api/task-stats returns success status', async () => {
        const res = await request(app).get('/api/task-stats');
        expect(res.status).toBe(200);
    });

    test('GET /api/task-stats returns correct response structure', async () => {
        const res = await request(app).get('/api/task-stats');
        
        expect(res.body).toHaveProperty('message');
        expect(res.body).toHaveProperty('statistics');
        expect(res.body.statistics).toHaveProperty('total_tasks');
        expect(res.body.statistics).toHaveProperty('completed_tasks');
        expect(res.body.statistics).toHaveProperty('completion_rate');
        expect(res.body).toHaveProperty('user_breakdown');
    });

    test('GET /api/task-stats with user_id parameter works', async () => {
        const res = await request(app).get('/api/task-stats?user_id=1');
        expect(res.status).toBe(200);
        expect(res.body.statistics).toBeDefined();
    });

    test('GET /api/task-stats with date_range parameter works', async () => {
        const res = await request(app).get('/api/task-stats?date_range=week');
        expect(res.status).toBe(200);
        expect(res.body.statistics).toBeDefined();
    });

    test('GET /api/task-stats statistics have correct data types', async () => {
        const res = await request(app).get('/api/task-stats');
        const stats = res.body.statistics;
        
        expect(typeof stats.total_tasks).toBe('number');
        expect(typeof stats.completed_tasks).toBe('number');
        expect(typeof stats.completion_rate).toBe('string');
        expect(Array.isArray(res.body.user_breakdown)).toBe(true);
    });
});
