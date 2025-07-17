import { jest } from '@jest/globals';
import AppointmentsService from '../services/appointmentsService.js';

describe('AppointmentsService', () => {
  let dbMock;
  let service;

  beforeEach(() => {
    dbMock = {
      any: jest.fn(),
      one: jest.fn(),
      oneOrNone: jest.fn(),
      tx: jest.fn(fn => fn(dbMock)),
    };
    service = new AppointmentsService(dbMock);
  });

  it('should get all appointments', async () => {
    dbMock.any
      .mockResolvedValueOnce([{ id: 1, pet_name: 'Test Pet' }])
      .mockResolvedValueOnce([{ id: 1, vet_name: 'Test Vet' }])
      .mockResolvedValueOnce([{ id: 1, pet_name: 'Test Pet' }]);

    const result = await service.getAllAppointments();
    expect(result.appointments).toHaveLength(1);
    expect(result.vets).toHaveLength(1);
    expect(result.pets).toHaveLength(1);
  });

  it('should get appointment by id', async () => {
    dbMock.oneOrNone.mockResolvedValueOnce({ id: 1, pet_id: 1, vet_id: 1 });
    dbMock.any
      .mockResolvedValueOnce([{ id: 1, vet_name: 'Test Vet' }])
      .mockResolvedValueOnce([{ id: 1, pet_name: 'Test Pet' }]);

    const result = await service.getAppointmentById(1);
    expect(result.appointment).toHaveProperty('id', 1);
    expect(result.vets).toHaveLength(1);
    expect(result.pets).toHaveLength(1);
  });

  it('should return null if appointment by id not found', async () => {
    dbMock.oneOrNone.mockResolvedValueOnce(null);
    const result = await service.getAppointmentById(999);
    expect(result).toBeNull();
  });

  it('should create an appointment', async () => {
    const appointmentData = { petId: 1, vetId: 1, appointmentDate: '2024-01-01', description: 'desc', details: 'details' };
    dbMock.tx = jest.fn(fn => fn(dbMock));
    dbMock.one.mockResolvedValueOnce({ id: 1, ...appointmentData });

    const result = await service.createAppointment(appointmentData);
    expect(result).toHaveProperty('id', 1);
    expect(dbMock.one).toHaveBeenCalled();
  });

  it('should update an appointment', async () => {
    const appointmentData = { petId: 1, vetId: 1, appointmentDate: '2024-01-01', description: 'desc', details: 'details' };
    dbMock.tx = jest.fn(fn => fn(dbMock));
    dbMock.oneOrNone.mockResolvedValueOnce({ id: 1, ...appointmentData });

    const result = await service.updateAppointment(1, appointmentData);
    expect(result).toHaveProperty('id', 1);
    expect(dbMock.oneOrNone).toHaveBeenCalled();
  });

  it('should throw error if updating non-existent appointment', async () => {
    dbMock.tx = jest.fn(fn => fn(dbMock));
    dbMock.oneOrNone.mockResolvedValueOnce(null);
    await expect(service.updateAppointment(999, {})).rejects.toThrow('Appointment not found');
  });

  it('should delete an appointment', async () => {
    dbMock.tx = jest.fn(fn => fn(dbMock));
    dbMock.oneOrNone.mockResolvedValueOnce({ id: 1 });
    const result = await service.deleteAppointment(1);
    expect(result).toHaveProperty('id', 1);
    expect(dbMock.oneOrNone).toHaveBeenCalled();
  });

  it('should throw error if deleting non-existent appointment', async () => {
    dbMock.tx = jest.fn(fn => fn(dbMock));
    dbMock.oneOrNone.mockResolvedValueOnce(null);
    await expect(service.deleteAppointment(999)).rejects.toThrow('Appointment not found');
  });

  it('should delete all appointments', async () => {
    dbMock.tx = jest.fn(fn => fn(dbMock));
    dbMock.any.mockResolvedValueOnce([{ id: 1 }, { id: 2 }]);
    const result = await service.deleteAllAppointments();
    expect(result).toHaveLength(2);
    expect(dbMock.any).toHaveBeenCalled();
  });
}); 