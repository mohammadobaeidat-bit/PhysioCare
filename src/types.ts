export type AppointmentStatus = 'pending' | 'accepted' | 'rejected';                 //AppointmentStatus

export interface Appointment {                   //Appoinment interface (شكل الموعد)      
  id: string;
  patientName: string;
  phone: string;
  date: string;
  time: string;
  condition: string;
  status: AppointmentStatus;
  createdAt: number;
}

export interface Service {                       //Sevice interface (حدمة علاجية)
  id: string;
  title: string;
  description: string;
  icon: string;
  price?: number;
}

export interface Product {                       //Product Interface (منتج الصيدلة)
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Medication' | 'Equipment' | 'Treatment';
  image?: string;
}

export interface ChatMessage {                   //ChatMessage Interface (يمثل رسالة داخل الشات بوت)
  role: 'user' | 'model';                        //user --> user       model --> Ai
  text: string;
}
