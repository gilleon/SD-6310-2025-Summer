import express from "express";
import { RESPONSE_CODES } from "../utils/constants.js";
import { MissingInputException, BadInputException } from "../utils/exceptions.js";
const router = express.Router();

export default (db) => {
    router.get("/", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = {};
        try {
            const appointments = await db.many("SELECT * FROM APPOINTMENTS");
            data.message = "Appointments Retrieved";
            data.appointments = appointments;
        } catch(error) {
            console.log(error);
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
            if (!id) {
                throw new MissingInputException("Id is required");
            } else if( isNaN(id)) {
                throw new BadInputException("Id should be a number");
            }
            const query = "SELECT * FROM APPOINTMENTS WHERE id = $1";
            const appointment = await db.oneOrNone(query, [id]);
            if (!appointment) {
                throw new BadInputException("Appointment doesn't exist");
            }
            data.message = "Appointment Retrieved";
            data.appointment = appointment;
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
                    data.message = "Unexcpeted Error :'(";
            }
        }
        res.status(status).json(data);
    });

    router.post("/", async (req, res) => {  
        const data = {};
        let status = RESPONSE_CODES.CREATED;

        try {
            const { petId, vetId, appointmentDate, description, details } = req.body;    
            if (!petId || !appointmentDate || !description) {
                throw new MissingInputException("At least petId, appointmentDate, and description should be provided");
            }
            const query = `
                INSERT INTO APPOINTMENTS (appointment_pet_id, appointment_vet_id, appointment_date, appointment_description, appointment_details)
                VALUES ($1, $2, $3, $4, $5)
                RETURNING *
            `;
            const values = [petId, vetId, appointmentDate, description, details];
            const appointment = await db.one(query, values);
            data.message = "Appointment Created";
            data.appointment = appointment;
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
                    data.message = "Unexcpeted Error :'(";
            }
        }
        res.status(status).json(data);
    });
    router.put("/:id", async (req, res) => {
        let status = RESPONSE_CODES.SUCCESS;
        const data = { };
        try {
            const { id } = req.params;
            const { petId, vetId, appointmentDate, description, details } = req.body;    
            if (!id) {
                throw new MissingInputException("Id is required");
            } else if( isNaN(id)) {
                throw new BadInputException("Id should be a number");
            } 
            else if (!petId || !appointmentDate || !description) {
                throw new MissingInputException("petId, appointmentDate, and description should be provided");
            }
            const query = `
                UPDATE APPOINTMENTS
                SET
                    appointment_pet_id = $1,
                    appointment_vet_id = $2,
                    appointment_date = $3,
                    appointment_description = $4,
                    appointment_details = $5,
                    updated_date = NOW()
                WHERE id = $6
                RETURNING *
            `;
            const values = [petId, vetId, appointmentDate, description, details, id ];
            const appointment = await db.one(query, values);
            if (!appointment) {
                throw new BadInputException("Appointment doesn't exist");
            }
            data.message = "Appointments Updated";
            data.appointment = appointment;
        } catch(error) {
            // return res.json(error)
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
                    if(error.code === "23503") {
                        data.message = error.constraint == "appointments_appointment_pet_id_fkey" ? "Pet doesn't exist" : "Vet doesn't exist";
                        status = RESPONSE_CODES.BAD_REQUEST;
                        break;
                    }
                    status = RESPONSE_CODES.INTERNAL_SERVER_ERROR;
                    data.message = "Unexcpeted Error :'(";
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
            if (!id) {
                throw new MissingInputException("Id is required");
            }
            const query = "DELETE FROM APPOINTMENTS WHERE id = $1 RETURNING *";
            const appointment = await db.one(query, [id]);
            if (!appointment) {
                throw new BadInputException("Appointment doesn't exist");
            }
            data.message = "Appointment Deleted";
            data.appointment = appointment;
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
                    data.message = "Unexcpeted Error :'(";
            }
        }

        res.status(status).json(data);
    });
    return router;
}

