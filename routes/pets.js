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
            console.log(error);
            status = 500;
            data.message = "Unexcpeted Error :'(";
        }

        res.status(status).json(data);
    });

    router.get("/:id", async (req, res) => {
        let status = 200;
        const data = {};

        try {
            const { id } = req.params;
            if(!id) {
                const caughtError = new Error("Missing pet id");
                caughtError.type = "MISSING_INPUT";
                throw caughtError;
            }
            else if(isNaN(id)) {
                console.log("HERE")
                const caughtError = new Error(`${id} is not a valid ID`);
                caughtError.type = "INVALID_ID_TYPE";
                throw caughtError;
            }
            const pet = await db.one("SELECT * FROM PETS WHERE ID = $1", [id]);
            data.message = "Pet Retrieved!";
            data.pet = pet;
        } catch(error) {
            switch(error.type) {
                case "MISSING_INPUT":
                    data.message = error.message;
                    status = 400;// replace 
                    break;
                case "INVALID_ID_TYPE":
                    data.message = error.message;
                    status = 400;
                    break; 
                default:
                    data.message = "An unexpected Error has occured";
                    status = 500;// replace 
                    break;
            }
        }

        res.status(status).json(data);
    });

    // router.post("/", async (req, res) => {
    //     let status = 200;
    //     const data = {};

    //     try {
    //         const { } = req.body;
            
    //     } catch(error) {

    //     }

    //     res.status(status).json(data);
    // });

    // router.put("/:id", async (req, res) => {

    //     let status = 200;
    //     const data = {};
        
    //     try {
            
    //     } catch(error) {

    //     }
    //     res.status(status).json(data);
    // });

    // router.patch("/:id", async (req, res) => {

    //     let status = 200;
    //     const data = {};
        
    //     try {
            
    //     } catch(error) {

    //     }
    //     res.status(status).json(data);
    // });

    // router.delete("/:id", async (req, res) => {

    //     let status = 200;
    //     const data = {};
        
    //     try {
            
    //     } catch(error) {

    //     }
    //     res.status(status).json(data);
    // });

    // router.delete("/", async (req, res) => {

    //     let status = 200;
    //     const data = {};
        
    //     try {
            
    //     } catch(error) {

    //     }
    //     res.status(status).json(data);
    // });

    return router;
}

