import express from "express";
import AppointmentController from "../controller/appointment.controller.js";

const router = express.Router();

router.post("/", AppointmentController.createAppointment);

export default router;