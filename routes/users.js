import express from "express";
import { RESPONSE_CODES } from "../utils/constants.js";

const router = express.Router();

export default (userService) => {
    router.get("/", async (req, res) => {
        try {
            const result = await userService.getUsersWithPagination(req.query);
            
            res.status(RESPONSE_CODES.SUCCESS).json({
                message: "Users Retrieved",
                users: result.users,
                pagination: result.pagination
            });
        } catch (error) {
            console.log(error);
            res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
                message: "Unexpected Error :'("
            });
        }
    });

    router.get("/:id", async (req, res) => {
        try {
            const user = await userService.getUserWithStatistics(req.params.id);
            
            res.status(RESPONSE_CODES.SUCCESS).json({
                message: "User Retrieved",
                user: user
            });
        } catch (error) {
            console.log(error);
            
            if (error.message === 'Invalid user ID' || error.message === 'User not found') {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: error.message
                });
            }
            
            res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
                message: "Unexpected Error :'("
            });
        }
    });

    router.post("/", async (req, res) => {
        try {
            const user = await userService.createUser(req.body);
            
            res.status(RESPONSE_CODES.CREATED).json({
                message: "User Created",
                user: user
            });
        } catch (error) {
            console.log(error);
            
            if (error.message.includes('required') || error.message.includes('email') || error.message.includes('empty')) {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: error.message
                });
            }
            
            if (error.code === "23505") {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: "Email already exists"
                });
            }
            
            res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
                message: "Unexpected Error :'("
            });
        }
    });

    router.put("/:id", async (req, res) => {
        try {
            const user = await userService.updateUser(req.params.id, req.body);
            
            res.status(RESPONSE_CODES.SUCCESS).json({
                message: "User Updated",
                user: user
            });
        } catch (error) {
            console.log(error);
            
            if (error.message.includes('Invalid') || error.message.includes('required') || 
                error.message.includes('email') || error.message.includes('empty')) {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: error.message
                });
            }
            
            if (error.code === "23505") {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: "Email already exists"
                });
            }
            
            res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
                message: "Unexpected Error :'("
            });
        }
    });

    router.patch("/:id", async (req, res) => {
        try {
            const user = await userService.partialUpdateUser(req.params.id, req.body);
            
            res.status(RESPONSE_CODES.SUCCESS).json({
                message: "User Updated",
                user: user
            });
        } catch (error) {
            console.log(error);
            
            if (error.message.includes('Invalid') || error.message.includes('fields') || 
                error.message.includes('email') || error.message.includes('empty')) {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: error.message
                });
            }
            
            if (error.code === "23505") {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: "Email already exists"
                });
            }
            
            res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
                message: "Unexpected Error :'("
            });
        }
    });

    router.delete("/:id", async (req, res) => {
        try {
            const user = await userService.deleteUser(req.params.id);
            
            res.status(RESPONSE_CODES.SUCCESS).json({
                message: "User Deleted",
                user: user
            });
        } catch (error) {
            console.log(error);
            
            if (error.message === 'Invalid user ID') {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: error.message
                });
            }
            
            res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
                message: "Unexpected Error :'("
            });
        }
    });

    router.get("/:id/tasks", async (req, res) => {
        try {
            const result = await userService.getUserTasks(req.params.id, req.query);
            
            res.status(RESPONSE_CODES.SUCCESS).json({
                message: "User Tasks Retrieved",
                user: result.user,
                tasks: result.tasks,
                total_tasks: result.total_tasks
            });
        } catch (error) {
            console.log(error);
            
            if (error.message === 'Invalid user ID' || error.message === 'User not found') {
                return res.status(RESPONSE_CODES.BAD_REQUEST).json({
                    message: error.message
                });
            }
            
            res.status(RESPONSE_CODES.INTERNAL_SERVER_ERROR).json({
                message: "Unexpected Error :'("
            });
        }
    });

    return router;
};