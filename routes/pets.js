import express from "express";
const router = express.Router();

export default (db) => {
    router.get("/", async (req, res) => {
        let status = 200;
        const data = {};
        try {
            const pets = await db.many("SELECT * FROM PETS");
            data.message = "Pets Retrieved";
            data.pets = pets;
        } catch(error) {
            status = 500;
            data.message = "Unexcpeted Error :'(";
        }

        res.status(status).json(data);
    });

    router.get("/:id", async (req, res) => {
        let status = 200;
        const data = {};

        try {
            
        } catch(error) {

        }

        res.status(status).json(data);
    });

    router.post("/", async (req, res) => {
        let status = 200;
        const data = {};

        try {
            const { } = req.body;
            
        } catch(error) {

        }

        res.status(status).json(data);
    });

    router.put("/:id", async (req, res) => {

        let status = 200;
        const data = {};
        
        try {
            
        } catch(error) {

        }
        res.status(status).json(data);
    });

    router.patch("/:id", async (req, res) => {

        let status = 200;
        const data = {};
        
        try {
            
        } catch(error) {

        }
        res.status(status).json(data);
    });

    router.delete("/:id", async (req, res) => {

        let status = 200;
        const data = {};
        
        try {
            
        } catch(error) {

        }
        res.status(status).json(data);
    });

    router.delete("/", async (req, res) => {

        let status = 200;
        const data = {};
        
        try {
            
        } catch(error) {

        }
        res.status(status).json(data);
    });

    return router;
}

