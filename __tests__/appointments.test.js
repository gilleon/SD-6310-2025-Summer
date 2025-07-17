import request from 'supertest';
import app from '../app.js';
import db from '../dbSetup.js';

beforeAll(async () => {
  await db.none("INSERT INTO VETS (id, vet_name) VALUES (1, 'Dr. Test Vet') ON CONFLICT (id) DO NOTHING");
  await db.none("INSERT INTO PETS (id, pet_name) VALUES (1, 'Test Pet') ON CONFLICT (id) DO NOTHING");
});

describe('Appointments API', () => {
  describe('GET /api/appointments', () => {
    it('should return all appointments with vets and pets', async () => {
      const response = await request(app)
        .get('/api/appointments')
        .expect(200);

      expect(response.body).toHaveProperty('appointments');
      expect(response.body).toHaveProperty('vets');
      expect(response.body).toHaveProperty('pets');
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toBe('Appointments Retrieved');
    });
  });

  describe('GET /api/appointments/:id', () => {
    it('should return 400 for invalid id', async () => {
      const response = await request(app)
        .get('/api/appointments/abc')
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('BadInputException');
    });

    it('should return 404 for non-existent appointment', async () => {
      const response = await request(app)
        .get('/api/appointments/99999')
        .expect(404);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('BadInputException');
    });
  });

  describe('POST /api/appointments', () => {
    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/appointments')
        .send({})
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('MissingInputException');
    });

    it('should create appointment with valid data', async () => {
      const appointmentData = {
        petId: 1,
        vetId: 1,
        appointmentDate: '2024-01-15T10:00:00Z',
        description: 'Regular checkup',
        details: 'Annual vaccination'
      };

      const response = await request(app)
        .post('/api/appointments')
        .send(appointmentData)
        .expect(201);

      expect(response.body).toHaveProperty('appointment');
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toBe('Appointment Created');
    });
  });

  describe('PUT /api/appointments/:id', () => {
    it('should return 400 for invalid id', async () => {
      const response = await request(app)
        .put('/api/appointments/abc')
        .send({})
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .put('/api/appointments/1')
        .send({})
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('MissingInputException');
    });
  });

  describe('DELETE /api/appointments/:id', () => {
    it('should return 400 for invalid id', async () => {
      const response = await request(app)
        .delete('/api/appointments/abc')
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('BadInputException');
    });
  });
}); 