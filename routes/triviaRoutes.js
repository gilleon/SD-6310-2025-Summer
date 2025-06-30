import express from "express";
import { RESPONSE_CODES } from "../utils/constants.js";

const router = express.Router();

export default (db) => {
    
    // GET all trivia activities (enhanced version of existing endpoint)
    router.get("/", async (req, res) => {
        try {
            const { category, difficulty, limit } = req.query;
            let baseQuery = "SELECT * FROM trivia_activities WHERE 1=1";
            const queryParams = [];
            let paramIndex = 1;

            if (category) {
                baseQuery += ` AND category ILIKE $${paramIndex++}`;
                queryParams.push(`%${category}%`);
            }

            if (difficulty) {
                baseQuery += ` AND difficulty = $${paramIndex++}`;
                queryParams.push(difficulty);
            }

            baseQuery += " ORDER BY created_date DESC";

            if (limit) {
                baseQuery += ` LIMIT $${paramIndex++}`;
                queryParams.push(parseInt(limit));
            }

            const activities = await db.any(baseQuery, queryParams);
            res.status(RESPONSE_CODES.SUCCESS).json({
                message: "Trivia activities retrieved successfully",
                count: activities.length,
                activities: activities
            });
        } catch (error) {
            console.error("Error fetching trivia activities:", error);
            res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
                message: "Error fetching trivia activities",
                error: error.message
            });
        }
    });

    // GET single trivia activity by ID
    router.get("/:id", async (req, res) => {
        try {
            const { id } = req.params;
            const query = "SELECT * FROM trivia_activities WHERE id = $1";
            const activity = await db.oneOrNone(query, [parseInt(id)]);

            if (!activity) {
                return res.status(RESPONSE_CODES.NOT_FOUND).json({
                    message: "Trivia activity not found"
                });
            }

            res.status(RESPONSE_CODES.SUCCESS).json({
                message: "Trivia activity retrieved successfully",
                activity: activity
            });
        } catch (error) {
            console.error("Error fetching trivia activity:", error);
            res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
                message: "Error fetching trivia activity",
                error: error.message
            });
        }
    });

    // POST - Create new trivia activity
    router.post("/", async (req, res) => {
        try {
            const { question, correct_answer, incorrect_answers, category, difficulty, points } = req.body;

            // Validation
            if (!question || !correct_answer || !incorrect_answers || !category) {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: "Missing required fields: question, correct_answer, incorrect_answers, category"
                });
            }

            if (!Array.isArray(incorrect_answers) || incorrect_answers.length === 0) {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: "incorrect_answers must be a non-empty array"
                });
            }

            const query = `
                INSERT INTO trivia_activities (question, correct_answer, incorrect_answers, category, difficulty, points)
                VALUES ($1, $2, $3, $4, $5, $6)
                RETURNING *
            `;

            const newActivity = await db.one(query, [
                question,
                correct_answer,
                JSON.stringify(incorrect_answers),
                category,
                difficulty || 'medium',
                points || 10
            ]);

            res.status(RESPONSE_CODES.CREATED).json({
                message: "Trivia activity created successfully",
                activity: newActivity
            });
        } catch (error) {
            console.error("Error creating trivia activity:", error);
            res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
                message: "Error creating trivia activity",
                error: error.message
            });
        }
    });

    // PUT - Update trivia activity
    router.put("/:id", async (req, res) => {
        try {
            const { id } = req.params;
            const { question, correct_answer, incorrect_answers, category, difficulty, points } = req.body;

            // Validation
            if (!question || !correct_answer || !incorrect_answers || !category) {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: "Missing required fields: question, correct_answer, incorrect_answers, category"
                });
            }

            if (!Array.isArray(incorrect_answers) || incorrect_answers.length === 0) {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: "incorrect_answers must be a non-empty array"
                });
            }

            const query = `
                UPDATE trivia_activities 
                SET question = $1, correct_answer = $2, incorrect_answers = $3, 
                    category = $4, difficulty = $5, points = $6, updated_date = CURRENT_TIMESTAMP
                WHERE id = $7
                RETURNING *
            `;

            const updatedActivity = await db.oneOrNone(query, [
                question,
                correct_answer,
                JSON.stringify(incorrect_answers),
                category,
                difficulty || 'medium',
                points || 10,
                parseInt(id)
            ]);

            if (!updatedActivity) {
                return res.status(RESPONSE_CODES.NOT_FOUND).json({
                    message: "Trivia activity not found"
                });
            }

            res.status(RESPONSE_CODES.SUCCESS).json({
                message: "Trivia activity updated successfully",
                activity: updatedActivity
            });
        } catch (error) {
            console.error("Error updating trivia activity:", error);
            res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
                message: "Error updating trivia activity",
                error: error.message
            });
        }
    });

    // DELETE - Delete trivia activity
    router.delete("/:id", async (req, res) => {
        try {
            const { id } = req.params;

            const query = "DELETE FROM trivia_activities WHERE id = $1 RETURNING *";
            const deletedActivity = await db.oneOrNone(query, [parseInt(id)]);

            if (!deletedActivity) {
                return res.status(RESPONSE_CODES.NOT_FOUND).json({
                    message: "Trivia activity not found"
                });
            }

            res.status(RESPONSE_CODES.SUCCESS).json({
                message: "Trivia activity deleted successfully",
                activity: deletedActivity
            });
        } catch (error) {
            console.error("Error deleting trivia activity:", error);
            res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
                message: "Error deleting trivia activity",
                error: error.message
            });
        }
    });

    return router;
};