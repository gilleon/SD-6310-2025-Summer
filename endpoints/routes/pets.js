import express from "express";
import { RESPONSE_CODES } from "../utils/constants.js";
import { MissingInputException, BadInputException } from "../utils/exceptions.js";
const router = express.Router();

export default (db) => {
    router.get("/", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        try {
            const pets = await db.query("SELECT * FROM PETS");
            data.message = "Pets Retrieved";
            data.pets = pets;
        } catch(error) {
            if(error.type === "QueryResultError") {
                data.message = "No Pets Found";
                status = RESPONSE_CODES.NOT_FOUND;
            } else if(error.type === "DatabaseError") {
                data.message = "Database Error Occurred";
                status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
            } else {
                data.message = "An unexpected Error has occured";
                status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
            }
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
            if(!id) {
                throw new MissingInputException("ID is required to retrieve a pet");
            }
            else if(isNaN(id)) {
                throw new BadInputException(`${id} is not a valid ID`);
            }
            const pet = await db.one("SELECT * FROM PETS WHERE ID = $1", [id]);
            const appointments = await db.query(
                "SELECT A.*, V.vet_email, V.vet_name, V.vet_phone FROM APPOINTMENTS A LEFT JOIN VETS V ON V.ID = A.appointment_vet_id WHERE A.appointment_pet_id = $1 ORDER BY A.appointment_date",
                [id]
            );
            pet.appointments = appointments;
            data.pet = pet;
            data.message = "Pet Retrieved!";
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
            const { petName, dateOfBirth } = req.body;
            if(!petName) {
                throw new MissingInputException("Name is required to create a pet");
            }
            await db.none("BEGIN TRANSACTION");
            const pet = await db.one(
                "INSERT INTO PETS (pet_name, pet_date_of_birth) VALUES ($1, $2) RETURNING *",
                [petName, dateOfBirth]
            );
            data.pet = pet;
            data.message = "Pet Created!";
            await db.none("COMMIT");
        } catch(error) {
            await db.none("ROLLBACK");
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

    router.put("/:id", async (req, res) => {

        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const { petName, dateOfBirth } = req.body;
            const { id } = req.params;
            if(!id) {
                throw new MissingInputException("ID is required to update a pet");
            }
            else if(isNaN(id)) {
                throw new BadInputException(`${id} is not a valid ID`);
            }
            else if(!petName || !dateOfBirth) {
                throw new MissingInputException("All pet fields are required to update a pet");
            }
            await db.none("BEGIN TRANSACTION");
            const pet = await db.one(
                "UPDATE PETS SET pet_name = $1, pet_date_of_birth = $2, updated_date = NOW() WHERE id = $3 RETURNING *",
                [petName, dateOfBirth, id]
            );
            data.pet = pet;
            data.message = "Pet Replaced!";
            await db.none("COMMIT");
            
        } catch(error) {
            await db.none("ROLLBACK");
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
                    data.message = error.name === "QueryResultError" ? "Pet Doesn't exist" : "An unexpected Error has occured";
                    status = error.name === "QueryResultError" ? RESPONSE_CODES.BAD_REQUEST : RESPONSE_CODES.INTERNAL_SERVER_ERROR; 
                    break;
            }
        }
        res.status(status).json(data);
    });

    router.patch("/:id", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const { petName, dateOfBirth } = req.body;
            const { id } = req.params;

            
            if(!id) {
                throw new MissingInputException("ID is required to update a pet");
            }
            else if(isNaN(id)) {
                throw new BadInputException(`${id} is not a valid ID`);
            }
            else if(!petName && !dateOfBirth) {
                throw new MissingInputException("At least one pet field is required to update a pet");
            }
            await db.none("BEGIN TRANSACTION");

            const pet = await db.one(
                "UPDATE PETS SET pet_name = COALESCE($1, pet_name), pet_date_of_birth = COALESCE($2, pet_date_of_birth), updated_date = NOW() WHERE id = $3 RETURNING *",
                [petName, dateOfBirth, id]
            );
            data.pet = pet;
            data.message = "Pet Updated!";
            await db.none("COMMIT");    
        } catch(error) {
            await db.none("ROLLBACK");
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
                    data.message = error.name === "QueryResultError" ? "Pet Doesn't exist" : "An unexpected Error has occured";
                    status = error.name === "QueryResultError" ? RESPONSE_CODES.BAD_REQUEST : RESPONSE_CODES.INTERNAL_SERVER_ERROR; 
                    break;
            }
        }
        res.status(status).json(data);
    });

    router.delete("/:id", async (req, res) => {

        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const { id } = req.params;

            if(!id) {
                throw new MissingInputException("ID is required to delete a pet");
            }
            else if(isNaN(id)) {
                throw new BadInputException(`${id} is not a valid ID`);
            }
            await db.none("BEGIN TRANSACTION");
            await db.none(
                "DELETE FROM APPOINTMENTS WHERE appointment_pet_id = $1",
                [id]
            );
            const pet = await db.one(
                "DELETE FROM PETS WHERE id = $1 RETURNING *",
                [id]
            );
            if(!pet) {
                throw new BadInputException("Pet doesn't exist");
            }
            data.message = "Pet Deleted!";
            await db.none("COMMIT");
        } catch(error) {
            await db.none("ROLLBACK");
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
                    data.message = error.name === "QueryResultError" ? "Pet Doesn't exist" : "An unexpected Error has occured";
                    status = error.name === "QueryResultError" ? RESPONSE_CODES.BAD_REQUEST : RESPONSE_CODES.INTERNAL_SERVER_ERROR; 
                    break;
            }
        }
        res.status(status).json(data);
    });

    router.delete("/", async (req, res) => {

        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        
        try {
            const pets = await db.many("SELECT ID FROM PETS");
            const petIds = pets.map(pet => pet.id);
            await db.none("BEGIN TRANSACTION");
            await db.none(
                "DELETE FROM APPOINTMENTS WHERE appointment_pet_id IN ($1:csv)",
                [petIds]
            );
            await db.none(
                "DELETE FROM PETS WHERE id IN ($1:csv)",
                [petIds]
            );
            data.message = "All Pets Deleted!";
            await db.none("COMMIT");
        } catch(error) {
            await db.none("ROLLBACK");
            switch(error.type) {
                default:
                    data.message = "An unexpected Error has occured";
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR; 
                    break;
            }
        }
        res.status(status).json(data);
    });

    return router;
}

