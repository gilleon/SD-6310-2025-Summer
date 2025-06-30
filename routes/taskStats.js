import express from "express";
import { RESPONSE_CODES } from "../utils/constants.js";

const router = express.Router();

export default (db) => {

    router.get("/", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const { user_id, date_range } = req.query;
            
            let baseQuery = `
                SELECT 
                    COUNT(*) as total_tasks,
                    COUNT(CASE WHEN task_status = 'completed' THEN 1 END) as completed_tasks,
                    COUNT(CASE WHEN task_status = 'in-progress' THEN 1 END) as in_progress_tasks,
                    COUNT(CASE WHEN task_status = 'pending' THEN 1 END) as pending_tasks,
                    COUNT(CASE WHEN priority = 'high' THEN 1 END) as high_priority_tasks,
                    COUNT(CASE WHEN priority = 'medium' THEN 1 END) as medium_priority_tasks,
                    COUNT(CASE WHEN priority = 'low' THEN 1 END) as low_priority_tasks,
                    COUNT(CASE WHEN due_date < NOW() AND task_status != 'completed' THEN 1 END) as overdue_tasks,
                    AVG(CASE WHEN task_status = 'completed' AND completed_at IS NOT NULL 
                        THEN EXTRACT(EPOCH FROM (completed_at - created_date))/86400 END) as avg_completion_days
                FROM tasks
                WHERE 1=1
            `;
            
            const queryParams = [];
            let paramIndex = 1;
            
            if (user_id) {
                baseQuery += ` AND assigned_to = $${paramIndex++}`;
                queryParams.push(parseInt(user_id));
            }
            
            if (date_range) {
                switch(date_range) {
                    case 'week':
                        baseQuery += ` AND created_date >= NOW() - INTERVAL '7 days'`;
                        break;
                    case 'month':
                        baseQuery += ` AND created_date >= NOW() - INTERVAL '30 days'`;
                        break;
                    case 'quarter':
                        baseQuery += ` AND created_date >= NOW() - INTERVAL '90 days'`;
                        break;
                }
            }
            
            const stats = await db.one(baseQuery, queryParams);

            let userBreakdown = null;
            if (!user_id) {
                const userStatsQuery = `
                    SELECT 
                        u.id,
                        u.name,
                        COUNT(t.id) as assigned_tasks,
                        COUNT(CASE WHEN t.task_status = 'completed' THEN 1 END) as completed_tasks
                    FROM users u
                    LEFT JOIN tasks t ON u.id = t.assigned_to
                    GROUP BY u.id, u.name
                    ORDER BY assigned_tasks DESC
                    LIMIT 10
                `;
                userBreakdown = await db.manyOrNone(userStatsQuery);
            }
            
            data.message = "Task Statistics Retrieved";
            data.statistics = {
                total_tasks: parseInt(stats.total_tasks),
                completed_tasks: parseInt(stats.completed_tasks),
                in_progress_tasks: parseInt(stats.in_progress_tasks),
                pending_tasks: parseInt(stats.pending_tasks),
                high_priority_tasks: parseInt(stats.high_priority_tasks),
                medium_priority_tasks: parseInt(stats.medium_priority_tasks),
                low_priority_tasks: parseInt(stats.low_priority_tasks),
                overdue_tasks: parseInt(stats.overdue_tasks),
                avg_completion_days: stats.avg_completion_days ? parseFloat(stats.avg_completion_days).toFixed(2) : null,
                completion_rate: stats.total_tasks > 0 ? 
                    ((parseInt(stats.completed_tasks) / parseInt(stats.total_tasks)) * 100).toFixed(2) : 0
            };
            
            if (userBreakdown) {
                data.user_breakdown = userBreakdown.map(user => ({
                    ...user,
                    assigned_tasks: parseInt(user.assigned_tasks),
                    completed_tasks: parseInt(user.completed_tasks),
                    completion_rate: user.assigned_tasks > 0 ? 
                        ((parseInt(user.completed_tasks) / parseInt(user.assigned_tasks)) * 100).toFixed(2) : 0
                }));
            }
            
        } catch(error) {
            console.log(error);
            status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
            data.message = "Unexpected Error :'(";
        }

        res.status(status).json(data);
    });

    return router;
};