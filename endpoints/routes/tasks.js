import express from "express";
import { RESPONSE_CODES } from "../utils/constants.js";
import { MissingInputException, BadInputException } from "../utils/exceptions.js";

const router = express.Router();

export default (db) => {
    // GET /api/tasks - Get all tasks
    router.get("/", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const { task_status, priority, assigned_to, limit = 50, offset = 0 } = req.query;
            
            let query = `
                SELECT t.*, 
                       u1.name as assigned_to_name,
                       u2.name as created_by_name
                FROM tasks t
                LEFT JOIN users u1 ON t.assigned_to = u1.id
                LEFT JOIN users u2 ON t.created_by = u2.id
                WHERE 1=1
            `;
            
            const queryParams = [];
            let paramIndex = 1;
            
            if (task_status) {
                query += ` AND t.task_status = $${paramIndex++}`;
                queryParams.push(task_status);
            }
            
            if (priority) {
                query += ` AND t.priority = $${paramIndex++}`;
                queryParams.push(priority);
            }
            
            if (assigned_to) {
                query += ` AND t.assigned_to = $${paramIndex++}`;
                queryParams.push(parseInt(assigned_to));
            }
            
            query += ` ORDER BY t.created_date DESC LIMIT $${paramIndex++} OFFSET $${paramIndex}`;
            queryParams.push(parseInt(limit), parseInt(offset));
            
            const tasks = await db.manyOrNone(query, queryParams);
            
            data.message = "Tasks Retrieved";
            data.tasks = tasks || [];
            
        } catch(error) {
            console.log(error);
            status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
            data.message = "Unexpected Error :'(";
        }

        res.status(status).json(data);
    });

    // GET /api/tasks/:id - Get single task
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
            
            const query = `
                SELECT t.*, 
                       u1.name as assigned_to_name,
                       u2.name as created_by_name
                FROM tasks t
                LEFT JOIN users u1 ON t.assigned_to = u1.id
                LEFT JOIN users u2 ON t.created_by = u2.id
                WHERE t.id = $1
            `;
            
            const task = await db.oneOrNone(query, [id]);
            if (!task) {
                throw new BadInputException("Task doesn't exist");
            }
            
            data.message = "Task Retrieved";
            data.task = task;
            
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

    // POST /api/tasks - Create new task
    router.post("/", async (req, res) => {
        const data = {};
        let status = RESPONSE_CODES.CREATED;

        try {
            const { title, description, task_status = 'pending', priority = 'medium', due_date, assigned_to, created_by } = req.body;
            
            if (!title) {
                throw new MissingInputException("Title is required");
            }
            
            if (title.trim().length === 0) {
                throw new BadInputException("Title cannot be empty");
            }
            
            const query = `
                INSERT INTO tasks (title, description, task_status, priority, due_date, assigned_to, created_by)
                VALUES ($1, $2, $3, $4, $5, $6, $7)
                RETURNING *
            `;
            
            const values = [
                title.trim(),
                description || null,
                task_status,
                priority,
                due_date || null,
                assigned_to || null,
                created_by || null
            ];
            
            const task = await db.one(query, values);
            data.message = "Task Created";
            data.task = task;
            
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
                    if (error.code === "23503") {
                        data.message = error.constraint?.includes("assigned_to") ? "Assigned user doesn't exist" : "Creating user doesn't exist";
                        status = RESPONSE_CODES.BAD_REQUEST;
                        break;
                    }
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
                    data.message = "Unexpected Error :'(";
            }
        }
        
        res.status(status).json(data);
    });

    // PUT /api/tasks/:id - Fully update task
    router.put("/:id", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const { id } = req.params;
            const { title, description, task_status = 'pending', priority = 'medium', due_date, assigned_to } = req.body;
            
            if (!id) {
                throw new MissingInputException("Id is required");
            } else if (isNaN(id)) {
                throw new BadInputException("Id should be a number");
            } else if (!title) {
                throw new MissingInputException("Title is required");
            }
            
            if (title.trim().length === 0) {
                throw new BadInputException("Title cannot be empty");
            }
            
            const query = `
                UPDATE tasks
                SET
                    title = $1,
                    description = $2,
                    task_status = $3,
                    priority = $4,
                    due_date = $5,
                    assigned_to = $6,
                    updated_date = NOW(),
                    completed_at = CASE WHEN $3 = 'completed' THEN NOW() ELSE NULL END
                WHERE id = $7
                RETURNING *
            `;
            
            const values = [
                title.trim(),
                description || null,
                task_status,
                priority,
                due_date || null,
                assigned_to || null,
                id
            ];
            
            const task = await db.one(query, values);
            if (!task) {
                throw new BadInputException("Task doesn't exist");
            }
            
            data.message = "Task Updated";
            data.task = task;
            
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
                    if (error.code === "23503") {
                        data.message = "Assigned user doesn't exist";
                        status = RESPONSE_CODES.BAD_REQUEST;
                        break;
                    }
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
                    data.message = "Unexpected Error :'(";
            }
        }

        res.status(status).json(data);
    });

    // PATCH /api/tasks/:id - Partially update task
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
            
            if (updates.title !== undefined && (!updates.title || updates.title.trim().length === 0)) {
                throw new BadInputException("Title cannot be empty");
            }
            
            const updateFields = [];
            const updateValues = [];
            let paramIndex = 1;
            
            const allowedFields = ['title', 'description', 'task_status', 'priority', 'due_date', 'assigned_to'];
            
            for (const [key, value] of Object.entries(updates)) {
                if (allowedFields.includes(key)) {
                    updateFields.push(`${key} = $${paramIndex++}`);
                    updateValues.push(key === 'title' && value ? value.trim() : value);
                }
            }
            
            if (updates.task_status === 'completed') {
                updateFields.push(`completed_at = NOW()`);
            } else if (updates.task_status && updates.task_status !== 'completed') {
                updateFields.push(`completed_at = NULL`);
            }
            
            updateFields.push(`updated_date = NOW()`);
            updateValues.push(parseInt(id));
            
            const query = `
                UPDATE tasks 
                SET ${updateFields.join(', ')}
                WHERE id = $${paramIndex}
                RETURNING *
            `;
            
            const task = await db.one(query, updateValues);
            if (!task) {
                throw new BadInputException("Task doesn't exist");
            }
            
            data.message = "Task Updated";
            data.task = task;
            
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
                    if (error.code === "23503") {
                        data.message = "Assigned user doesn't exist";
                        status = RESPONSE_CODES.BAD_REQUEST;
                        break;
                    }
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
                    data.message = "Unexpected Error :'(";
            }
        }

        res.status(status).json(data);
    });

    // DELETE /api/tasks/:id - Delete task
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
            
            const query = "DELETE FROM tasks WHERE id = $1 RETURNING *";
            const task = await db.one(query, [id]);
            
            if (!task) {
                throw new BadInputException("Task doesn't exist");
            }
            
            data.message = "Task Deleted";
            data.task = task;
            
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