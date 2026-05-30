import Appointment from "../models/appointment.js";

class AppointmentService {
  static async create(data) {
    const appointment = await Appointment.create({
      full_name: data.full_name,
      phone: data.phone,
      email: data.email,
      province_id: data.province_id,
      car_id: data.car_id,
      content: data.content,
      status: "pending",
    });

    return appointment;
  }
}

export default AppointmentService;