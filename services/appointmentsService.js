export default class AppointmentsService {
  constructor(db) {
    this.db = db;
  }

  async getAllAppointments() {
    const appointments = await this.db.any(`
      SELECT 
        A.ID, A.appointment_date, A.appointment_description, A.appointment_details,
        P.pet_name, P.pet_date_of_birth, V.vet_name, V.vet_email, V.vet_phone
      FROM APPOINTMENTS A 
      JOIN PETS P 
        ON A.appointment_pet_id = P.id 
      LEFT JOIN VETS V 
        ON A.appointment_vet_id = V.id
    `);

    const vets = await this.db.any("SELECT id, vet_name FROM VETS");
    const pets = await this.db.any("SELECT id, pet_name FROM PETS");

    return {
      appointments,
      vets,
      pets
    };
  }

  async getAppointmentById(id) {
    const appointment = await this.db.oneOrNone(`
      SELECT 
        A.ID, A.appointment_date, A.appointment_description, A.appointment_details,
        P.pet_name, P.pet_date_of_birth, V.vet_name, V.vet_email, V.vet_phone,
        A.appointment_vet_id AS vet_id, A.appointment_pet_id AS pet_id
      FROM APPOINTMENTS A
      JOIN PETS P 
        ON A.appointment_pet_id = P.id 
      LEFT JOIN VETS V 
        ON A.appointment_vet_id = V.id
      WHERE A.id = $1
    `, [id]);

    if (!appointment) {
      return null;
    }

    const vets = await this.db.any("SELECT id, vet_name FROM VETS");
    const pets = await this.db.any("SELECT id, pet_name FROM PETS");

    return {
      appointment,
      vets,
      pets
    };
  }

  async createAppointment(appointmentData) {
    const { petId, vetId, appointmentDate, description, details } = appointmentData;

    return this.db.tx(async t => {
      const appointment = await t.one(`
        INSERT INTO APPOINTMENTS (appointment_pet_id, appointment_vet_id, appointment_date, appointment_description, appointment_details)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
      `, [petId, vetId, appointmentDate, description, details]);

      return appointment;
    });
  }

  async updateAppointment(id, appointmentData) {
    const { petId, vetId, appointmentDate, description, details } = appointmentData;
    
    const finalVetId = vetId === 0 ? null : vetId;

    return this.db.tx(async t => {
      const appointment = await t.oneOrNone(`
        UPDATE APPOINTMENTS
        SET
          appointment_pet_id = $1,
          appointment_vet_id = COALESCE($2, appointment_vet_id),
          appointment_date = $3,
          appointment_description = $4,
          appointment_details = $5,
          updated_date = NOW()
        WHERE id = $6
        RETURNING *
      `, [petId, finalVetId, appointmentDate, description, details, id]);

      if (!appointment) {
        throw new Error('Appointment not found');
      }

      return appointment;
    });
  }

  async deleteAppointment(id) {
    return this.db.tx(async t => {
      const appointment = await t.oneOrNone(`
        DELETE FROM APPOINTMENTS WHERE id = $1 RETURNING *
      `, [id]);

      if (!appointment) {
        throw new Error('Appointment not found');
      }

      return appointment;
    });
  }

  async deleteAllAppointments() {
    return this.db.tx(async t => {
      const appointments = await t.any(`
        DELETE FROM APPOINTMENTS RETURNING *
      `);

      return appointments;
    });
  }
} 