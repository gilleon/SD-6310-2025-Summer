import express from "express";
import { RESPONSE_CODES } from "../../.vscode/utils/constants.js";
import { MissingInputException, BadInputException } from "../../.vscode/utils/exceptions.js";

const router = express.Router();

// Helper function to validate email
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export default (db) => {
    // GET /api/users - Get all users with optional filtering
    router.get("/", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const { role, search, limit = 50, offset = 0 } = req.query;
            
            let query = 'SELECT id, name, email, role, avatar_url, created_date, updated_date FROM users WHERE 1=1';
            const queryParams = [];
            let paramIndex = 1;
            
            if (role) {
                query += ` AND role = $${paramIndex++}`;
                queryParams.push(role);
            }
            
            if (search) {
                query += ` AND (name ILIKE $${paramIndex++} OR email ILIKE $${paramIndex++})`;
                queryParams.push(`%${search}%`, `%${search}%`);
                paramIndex++; // Increment again since we used two parameters
            }
            
            query += ` ORDER BY created_date DESC LIMIT $${paramIndex++} OFFSET $${paramIndex}`;
            queryParams.push(parseInt(limit), parseInt(offset));
            
            const users = await db.manyOrNone(query, queryParams);
            
            // Get total count for pagination
            let countQuery = 'SELECT COUNT(*) FROM users WHERE 1=1';
            const countParams = [];
            let countParamIndex = 1;
            
            if (role) {
                countQuery += ` AND role = $${countParamIndex++}`;
                countParams.push(role);
            }
            
            if (search) {
                countQuery += ` AND (name ILIKE $${countParamIndex++} OR email ILIKE $${countParamIndex++})`;
                countParams.push(`%${search}%`, `%${search}%`);
                countParamIndex++;
            }
            
            const totalCount = await db.one(countQuery, countParams);
            
            data.message = "Users Retrieved";
            data.users = users || [];
            data.pagination = {
                total: parseInt(totalCount.count),
                limit: parseInt(limit),
                offset: parseInt(offset),
                hasMore: parseInt(offset) + parseInt(limit) < parseInt(totalCount.count)
            };
            
        } catch(error) {
            console.log(error);
            status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
            data.message = "Unexpected Error :'(";
        }

        res.status(status).json(data);
    });

    // GET /api/users/:id - Get single user with task statistics
    router.get("/:id", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const { id } = req.params;
            if (!id) {
                throw new MissingInputException("Id is required");
            } else if (isNaN(id)) {
                throw new BadInputException("Id should be a number");
            }
            
            const userQuery = `
                SELECT id, name, email, role, avatar_url, created_date, updated_date 
                FROM users 
                WHERE id = $1
            `;
            
            const user = await db.oneOrNone(userQuery, [id]);
            if (!user) {
                throw new BadInputException("User doesn't exist");
            }
            
            // Get user's task statistics
            const taskStatsQuery = `
                SELECT 
                    COUNT(*) as total_tasks,
                    COUNT(CASE WHEN task_status = 'completed' THEN 1 END) as completed_tasks,
                    COUNT(CASE WHEN task_status = 'in-progress' THEN 1 END) as in_progress_tasks,
                    COUNT(CASE WHEN task_status = 'pending' THEN 1 END) as pending_tasks
                FROM tasks 
                WHERE assigned_to = $1
            `;
            
            const taskStats = await db.one(taskStatsQuery, [id]);
            
            data.message = "User Retrieved";
            data.user = {
                ...user,
                task_statistics: {
                    total_tasks: parseInt(taskStats.total_tasks),
                    completed_tasks: parseInt(taskStats.completed_tasks),
                    in_progress_tasks: parseInt(taskStats.in_progress_tasks),
                    pending_tasks: parseInt(taskStats.pending_tasks)
                }
            };
            
        } catch(error) {
            console.log(error);
            switch (error.type) {
                case MissingInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                case BadInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                default:
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
                    data.message = "Unexpected Error :'(";
            }
        }
        
        res.status(status).json(data);
    });

    // POST /api/users - Create new user
    router.post("/", async (req, res) => {
        const data = {};
        let status = RESPONSE_CODES.CREATED;

        try {
            const { name, email, role = 'user', avatar_url } = req.body;
            
            if (!name || !email) {
                throw new MissingInputException("Name and email are required");
            }
            
            if (name.trim().length === 0) {
                throw new BadInputException("Name cannot be empty");
            }
            
            if (!isValidEmail(email)) {
                throw new BadInputException("Valid email is required");
            }
            
            const query = `
                INSERT INTO users (name, email, role, avatar_url)
                VALUES ($1, $2, $3, $4)
                RETURNING id, name, email, role, avatar_url, created_date, updated_date
            `;
            
            const values = [
                name.trim(),
                email.toLowerCase().trim(),
                role,
                avatar_url || null
            ];
            
            const user = await db.one(query, values);
            data.message = "User Created";
            data.user = user;
            
        } catch(error) {
            console.log(error);
            switch (error.type) {
                case MissingInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                case BadInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                default:
                    if (error.code === "23505") { // Unique constraint violation
                        data.message = "Email already exists";
                        status = RESPONSE_CODES.BAD_REQUEST;
                        break;
                    }
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
                    data.message = "Unexpected Error :'(";
            }
        }
        
        res.status(status).json(data);
    });

    // PUT /api/users/:id - Fully update user
    router.put("/:id", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const { id } = req.params;
            const { name, email, role = 'user', avatar_url } = req.body;
            
            if (!id) {
                throw new MissingInputException("Id is required");
            } else if (isNaN(id)) {
                throw new BadInputException("Id should be a number");
            } else if (!name || !email) {
                throw new MissingInputException("Name and email are required");
            }
            
            if (name.trim().length === 0) {
                throw new BadInputException("Name cannot be empty");
            }
            
            if (!isValidEmail(email)) {
                throw new BadInputException("Valid email is required");
            }
            
            const query = `
                UPDATE users 
                SET 
                    name = $1, 
                    email = $2, 
                    role = $3, 
                    avatar_url = $4, 
                    updated_date = NOW()
                WHERE id = $5
                RETURNING id, name, email, role, avatar_url, created_date, updated_date
            `;
            
            const values = [
                name.trim(),
                email.toLowerCase().trim(),
                role,
                avatar_url || null,
                id
            ];
            
            const user = await db.one(query, values);
            if (!user) {
                throw new BadInputException("User doesn't exist");
            }
            
            data.message = "User Updated";
            data.user = user;
            
        } catch(error) {
            console.log(error);
            switch (error.type) {
                case MissingInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                case BadInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                default:
                    if (error.code === "23505") { // Unique constraint violation
                        data.message = "Email already exists";
                        status = RESPONSE_CODES.BAD_REQUEST;
                        break;
                    }
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
                    data.message = "Unexpected Error :'(";
            }
        }

        res.status(status).json(data);
    });

    // PATCH /api/users/:id - Partially update user
    router.patch("/:id", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const { id } = req.params;
            const updates = req.body;
            
            if (!id) {
                throw new MissingInputException("Id is required");
            } else if (isNaN(id)) {
                throw new BadInputException("Id should be a number");
            }
            
            if (Object.keys(updates).length === 0) {
                throw new BadInputException("No fields to update");
            }
            
            // Validate fields if provided
            if (updates.name !== undefined && (!updates.name || updates.name.trim().length === 0)) {
                throw new BadInputException("Name cannot be empty");
            }
            
            if (updates.email !== undefined && !isValidEmail(updates.email)) {
                throw new BadInputException("Valid email is required");
            }
            
            // Build dynamic update query
            const updateFields = [];
            const updateValues = [];
            let paramIndex = 1;
            
            const allowedFields = ['name', 'email', 'role', 'avatar_url'];
            
            for (const [key, value] of Object.entries(updates)) {
                if (allowedFields.includes(key)) {
                    updateFields.push(`${key} = $${paramIndex++}`);
                    if (key === 'email') {
                        updateValues.push(value.toLowerCase().trim());
                    } else if (key === 'name') {
                        updateValues.push(value.trim());
                    } else {
                        updateValues.push(value);
                    }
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
            
            const user = await db.one(query, updateValues);
            if (!user) {
                throw new BadInputException("User doesn't exist");
            }
            
            data.message = "User Updated";
            data.user = user;
            
        } catch(error) {
            console.log(error);
            switch (error.type) {
                case MissingInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                case BadInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                default:
                    if (error.code === "23505") { // Unique constraint violation
                        data.message = "Email already exists";
                        status = RESPONSE_CODES.BAD_REQUEST;
                        break;
                    }
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
                    data.message = "Unexpected Error :'(";
            }
        }

        res.status(status).json(data);
    });

    // DELETE /api/users/:id - Delete user
    router.delete("/:id", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const { id } = req.params;
            if (!id) {
                throw new MissingInputException("Id is required");
            } else if (isNaN(id)) {
                throw new BadInputException("Id should be a number");
            }
            
            // First, update tasks to unassign this user
            const updateTasksQuery = `
                UPDATE tasks 
                SET assigned_to = NULL, created_by = NULL 
                WHERE assigned_to = $1 OR created_by = $1
            `;
            await db.none(updateTasksQuery, [id]);
            
            // Then delete the user
            const deleteQuery = "DELETE FROM users WHERE id = $1 RETURNING id, name, email, role";
            const user = await db.one(deleteQuery, [id]);
            
            if (!user) {
                throw new BadInputException("User doesn't exist");
            }
            
            data.message = "User Deleted";
            data.user = user;
            
        } catch(error) {
            console.log(error);
            switch (error.type) {
                case MissingInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                case BadInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                default:
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
                    data.message = "Unexpected Error :'(";
            }
        }

        res.status(status).json(data);
    });

    // GET /api/users/:id/tasks - Get all tasks assigned to a user
    router.get("/:id/tasks", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const { id } = req.params;
            const { task_status, priority, limit = 50, offset = 0 } = req.query;
            
            if (!id) {
                throw new MissingInputException("Id is required");
            } else if (isNaN(id)) {
                throw new BadInputException("Id should be a number");
            }
            
            // Check if user exists
            const user = await db.oneOrNone('SELECT id, name FROM users WHERE id = $1', [id]);
            if (!user) {
                throw new BadInputException("User doesn't exist");
            }
            
            let query = `
                SELECT t.*, u.name as created_by_name
                FROM tasks t
                LEFT JOIN users u ON t.created_by = u.id
                WHERE t.assigned_to = $1
            `;
            
            const queryParams = [parseInt(id)];
            let paramIndex = 2;

            if (task_status) {
                query += ` AND t.task_status = $${paramIndex++}`;
                queryParams.push(task_status);
            }
            
            if (priority) {
                query += ` AND t.priority = $${paramIndex++}`;
                queryParams.push(priority);
            }
            
            query += ` ORDER BY t.created_date DESC LIMIT $${paramIndex++} OFFSET $${paramIndex}`;
            queryParams.push(parseInt(limit), parseInt(offset));
            
            const tasks = await db.manyOrNone(query, queryParams);
            
            data.message = "User Tasks Retrieved";
            data.user = user;
            data.tasks = tasks || [];
            data.total_tasks = tasks?.length || 0;
            
        } catch(error) {
            console.log(error);
            switch (error.type) {
                case MissingInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                case BadInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                default:
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
                    data.message = "Unexpected Error :'(";
            }
        }

        res.status(status).json(data);
    });

    return router;
};