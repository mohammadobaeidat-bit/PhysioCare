import { Service } from '@/src/types';      //import Typescript Type (Service)

export const serviceService = {             //object for services
  async getAll(): Promise<Service[]> { 
    const response = await fetch('http://localhost:5000/api/services');   //send request
    if (!response.ok) throw new Error('Failed to fetch services');
    return response.json();
  }
};
