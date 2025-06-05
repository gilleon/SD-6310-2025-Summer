import express from "express";
import { RESPONSE_CODES } from "../utils/constants.js";
import { MissingInputException, BadInputException } from "../utils/exceptions.js";
const router = express.Router();


export default (db) => {
    router.get("/", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        try {
            const pets = await db.many("SELECT * FROM PETS");
            data.message = "Pets Retrieved";
            data.pets = pets;
        } catch(error) {
            status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
            data.message = "Unexcpeted Error :'(";
        }

        res.status(status).json(data);
    });

    router.get("/:id", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};

        try {
            const { id } = req.params;
            console.log(`Retrieving pet with ID: ${id}`);
            if(!id) {
                throw new MissingInputException("ID is required to retrieve a pet");
            }
            else if(isNaN(id)) {
                throw new BadInputException(`${id} is not a valid ID`);
            }
            const pet = await db.one("SELECT * FROM PETS WHERE ID = $1", [id]);
            data.message = "Pet Retrieved!";
            data.pet = pet;
        } catch(error) {
            switch(error.type) {
                case MissingInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                case BadInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break; 
                default:
                    data.message = "An unexpected Error has occured";
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR; 
                    break;
            }
        }

        res.status(status).json(data);
    });

    router.post("/", async (req, res) => {
        let status = RESPONSE_CODES.CREATED;
        const data = {};

        try {
            const { name, dateOfBirth } = req.body;
            if(!name) {
                throw new MissingInputException("Name is required to create a pet");
            }
            const pet = await db.one(
                "INSERT INTO PETS (pet_name, pet_date_of_birth) VALUES ($1, $2) RETURNING *",
                [name, dateOfBirth]
            );
            data.pet = pet;
            data.message = "Pet Created!";
        } catch(error) {
            switch(error.type) {
                case MissingInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break;
                case BadInputException.type:
                    data.message = error.message;
                    status = RESPONSE_CODES.BAD_REQUEST;
                    break; 
                default:
                    data.message = "An unexpected Error has occured";
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR; 
                    break;
            }
        }

        res.status(status).json(data);
    });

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

