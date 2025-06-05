import express from "express";
const router = express.Router();

export default (db) => {
    router.get("/", async (req, res) => {
        let status = 200;
        const data = {};
        try {
            const pets = await db.many("SELECT * FROM APPOINTMENTS");
            data.message = "Appointments Retrieved";
            data.pets = pets;
        } catch(error) {
            console.log(error);
            status = 500;
            data.message = "Unexcpeted Error :'(";
        }

        res.status(status).json(data);
    });
    return router;
}

