import AppointmentService from "../service/appointment.service.js";

class AppointmentController {
  static async createAppointment(req, res) {
    try {
      const appointment = await AppointmentService.create(req.body);

      return res.status(201).json({
        success: true,
        data: appointment,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export default AppointmentController;