// tests/users/userPerformance.test.js
import { createUserService } from '../../users/userFactory.js';
import db from '../../dbSetup.js';

// Skip tests if no database connection is available (CI environment)
const skipIfNoDB = process.env.NODE_ENV === 'test' && !process.env.DATABASE_URL ? describe.skip : describe;

skipIfNoDB('User Service - Performance Tests', () => {
    let userService;

    beforeAll(() => {
        userService = createUserService(db);
    });

    afterAll(async () => {
        if (db.$pool) {
            await db.$pool.end();
        }
    });

    test('should handle large pagination requests efficiently', async () => {
        const startTime = Date.now();
        
        const result = await userService.getUsersWithPagination({
            limit: 100,
            offset: 0
        });
        
        const endTime = Date.now();
        const executionTime = endTime - startTime;

        expect(executionTime).toBeLessThan(1000);
        expect(result.users).toBeDefined();
        expect(result.pagination).toBeDefined();
    });

    test('should handle concurrent user operations', async () => {
        const promises = [];
        
        for (let i = 0; i < 10; i++) {
            promises.push(userService.getUsers({ limit: 10 }));
        }

        const startTime = Date.now();
        const results = await Promise.all(promises);
        const endTime = Date.now();
        const executionTime = endTime - startTime;

        expect(executionTime).toBeLessThan(2000);
        expect(results).toHaveLength(10);
        results.forEach(result => {
            expect(Array.isArray(result)).toBe(true);
        });
    });
});