import { Appointment, AppointmentStatus } from '@/src/types';

export const appointmentService = {               //create object include all appointement
  async create(appointment: Omit<Appointment, 'id' | 'status' | 'createdAt'>) {        // create new appoinrement
    const response = await fetch('http://localhost:5000/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(appointment),                  //send data to Backend
    });
    if (!response.ok) throw new Error('Failed to create appointment');
    return response.json();                                //return data from Server
  },

  async updateStatus(id: string, status: AppointmentStatus) {                       //Change appointment status
    const response = await fetch(`http://localhost:5000/api/appointments/${id}/status`, {
      method: 'PATCH',     //API
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) throw new Error('Failed to update status');
    return response.json();
  },

  async delete(id: string) {              //delete apointment
    const response = await fetch(`http://localhost:5000/api/appointments/${id}`, {
      method: 'DELETE',   //API
    });
    if (!response.ok) throw new Error('Failed to delete appointment');
    return response.json();
  },

  async getAll(statusFilter?: AppointmentStatus | 'all'): Promise<Appointment[]> {     //get all appointements
    const response = await fetch('http://localhost:5000/api/appointments');
    if (!response.ok) throw new Error('Failed to fetch appointments');
    const data: Appointment[] = await response.json();             //استلام البيانات
    if (statusFilter && statusFilter !== 'all') {                    //Filters
      return data.filter(app => app.status === statusFilter);
    }
    return data;
  }
};
