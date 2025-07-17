import express from "express";
import AppointmentsService from "../services/appointmentsService.js";
import { 
  validateAppointment, 
  validateAppointmentId, 
  validateAppointmentUpdate 
} from "../middleware/appointmentsValidation.js";

export default (db) => {
  const router = express.Router();
  const service = new AppointmentsService(db);

  router.get("/", async (req, res, next) => {
    try {
      const result = await service.getAllAppointments();
      res.json({
        message: "Appointments Retrieved",
        ...result
      });
    } catch (err) {
      next(err);
    }
  });

  router.get("/:id", validateAppointmentId, async (req, res, next) => {
    try {
      const result = await service.getAppointmentById(req.params.id);
      if (!result) {
        return res.status(404).json({ 
          error: "BadInputException", 
          message: "Appointment doesn't exist" 
        });
      }
      res.json({
        message: "Appointment Retrieved",
        ...result
      });
    } catch (err) {
      next(err);
    }
  });

  router.post("/", validateAppointment, async (req, res, next) => {
    try {
      const appointment = await service.createAppointment(req.body);
      res.status(201).json({
        message: "Appointment Created",
        appointment
      });
    } catch (err) {
      next(err);
    }
  });

  router.put("/:id", validateAppointmentId, validateAppointmentUpdate, async (req, res, next) => {
    try {
      const appointment = await service.updateAppointment(req.params.id, req.body);
      res.json({
        message: "Appointments Updated",
        appointment
      });
    } catch (err) {
      next(err);
    }
  });

  router.delete("/:id", validateAppointmentId, async (req, res, next) => {
    try {
      const appointment = await service.deleteAppointment(req.params.id);
      res.json({
        message: "Appointment Deleted",
        appointment
      });
    } catch (err) {
      next(err);
    }
  });

  router.delete("/", async (req, res, next) => {
    try {
      const appointments = await service.deleteAllAppointments();
      res.json({
        message: "All Appointments Deleted",
        appointments
      });
    } catch (err) {
      next(err);
    }
  });

  return router;
};

