// users/userConnector.js
export class UserConnector {
    constructor(db) {
        this.db = db;
    }

    async findAll(filters = {}) {
        let query = 'SELECT id, name, email, role, avatar_url, created_date, updated_date FROM users WHERE 1=1';
        const queryParams = [];
        let paramIndex = 1;

        if (filters.role) {
            query += ` AND role = $${paramIndex++}`;
            queryParams.push(filters.role);
        }

        if (filters.search) {
            query += ` AND (name ILIKE $${paramIndex++} OR email ILIKE $${paramIndex++})`;
            queryParams.push(`%${filters.search}%`, `%${filters.search}%`);
            paramIndex++;
        }

        query += ` ORDER BY created_date DESC`;
        
        if (filters.limit) {
            query += ` LIMIT $${paramIndex++}`;
            queryParams.push(parseInt(filters.limit));
        }
        
        if (filters.offset) {
            query += ` OFFSET $${paramIndex}`;
            queryParams.push(parseInt(filters.offset));
        }

        return await this.db.manyOrNone(query, queryParams);
    }

    async findById(id) {
        const query = `
            SELECT id, name, email, role, avatar_url, created_date, updated_date 
            FROM users 
            WHERE id = $1
        `;
        return await this.db.oneOrNone(query, [id]);
    }

    async countAll(filters = {}) {
        let query = 'SELECT COUNT(*) FROM users WHERE 1=1';
        const queryParams = [];
        let paramIndex = 1;

        if (filters.role) {
            query += ` AND role = $${paramIndex++}`;
            queryParams.push(filters.role);
        }

        if (filters.search) {
            query += ` AND (name ILIKE $${paramIndex++} OR email ILIKE $${paramIndex++})`;
            queryParams.push(`%${filters.search}%`, `%${filters.search}%`);
            paramIndex++;
        }

        const result = await this.db.one(query, queryParams);
        return parseInt(result.count);
    }

    async create(userData) {
        const query = `
            INSERT INTO users (name, email, role, avatar_url)
            VALUES ($1, $2, $3, $4)
            RETURNING id, name, email, role, avatar_url, created_date, updated_date
        `;
        return await this.db.one(query, [
            userData.name,
            userData.email,
            userData.role,
            userData.avatar_url
        ]);
    }

    async update(id, userData) {
        const query = `
            UPDATE users 
            SET name = $1, email = $2, role = $3, avatar_url = $4, updated_date = NOW()
            WHERE id = $5
            RETURNING id, name, email, role, avatar_url, created_date, updated_date
        `;
        return await this.db.one(query, [
            userData.name,
            userData.email,
            userData.role,
            userData.avatar_url,
            id
        ]);
    }

    async partialUpdate(id, updates) {
        const updateFields = [];
        const updateValues = [];
        let paramIndex = 1;

        const allowedFields = ['name', 'email', 'role', 'avatar_url'];
        
        for (const [key, value] of Object.entries(updates)) {
            if (allowedFields.includes(key)) {
                updateFields.push(`${key} = $${paramIndex++}`);
                updateValues.push(value);
            }
        }

        updateFields.push(`updated_date = NOW()`);
        updateValues.push(parseInt(id));

        const query = `
            UPDATE users 
            SET ${updateFields.join(', ')}
            WHERE id = $${paramIndex}
            RETURNING id, name, email, role, avatar_url, created_date, updated_date
        `;

        return await this.db.one(query, updateValues);
    }

    async delete(id) {
        // First update tasks to unassign user
        await this.db.none(
            'UPDATE tasks SET assigned_to = NULL, created_by = NULL WHERE assigned_to = $1 OR created_by = $1',
            [id]
        );
        
        // Then delete user
        return await this.db.one(
            'DELETE FROM users WHERE id = $1 RETURNING id, name, email, role',
            [id]
        );
    }

    async findTasksForUser(userId, filters = {}) {
        let query = `
            SELECT t.*, u.name as created_by_name
            FROM tasks t
            LEFT JOIN users u ON t.created_by = u.id
            WHERE t.assigned_to = $1
        `;
        
        const queryParams = [parseInt(userId)];
        let paramIndex = 2;

        if (filters.task_status) {
            query += ` AND t.task_status = $${paramIndex++}`;
            queryParams.push(filters.task_status);
        }
        
        if (filters.priority) {
            query += ` AND t.priority = $${paramIndex++}`;
            queryParams.push(filters.priority);
        }
        
        query += ` ORDER BY t.created_date DESC`;
        
        if (filters.limit) {
            query += ` LIMIT $${paramIndex++}`;
            queryParams.push(parseInt(filters.limit));
        }
        
        if (filters.offset) {
            query += ` OFFSET $${paramIndex}`;
            queryParams.push(parseInt(filters.offset));
        }

        return await this.db.manyOrNone(query, queryParams);
    }

    async getTaskStatsForUser(userId) {
        const query = `
            SELECT 
                COUNT(*) as total_tasks,
                COUNT(CASE WHEN task_status = 'completed' THEN 1 END) as completed_tasks,
                COUNT(CASE WHEN task_status = 'in-progress' THEN 1 END) as in_progress_tasks,
                COUNT(CASE WHEN task_status = 'pending' THEN 1 END) as pending_tasks
            FROM tasks 
            WHERE assigned_to = $1
        `;
        return await this.db.one(query, [userId]);
    }
}