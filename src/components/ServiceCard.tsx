import { motion } from 'motion/react';
import * as Icons from 'lucide-react';             //Import all Lucide icons
import { Service } from '@/src/types';

interface ServiceCardProps {
  service: Service;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {       //create component , it receives data coming from Home.tsx
  const IconComponent = (Icons as any)[service.icon] || Icons.Activity;

  return (
    <motion.div                                                 //Animation
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}                                 //works once
      transition={{ delay: index * 0.1 }}
      className="bg-white p-8 rounded-2xl border border-teal-50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group text-start"
    >
      <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-600 transition-colors">
        <IconComponent className="w-7 h-7 text-teal-600 group-hover:text-white transition-colors" />     
      </div>
      <h3 className="text-xl font-bold text-teal-900 mb-3 tracking-tight">{service.title}</h3>           
      <p className="text-gray-600 text-sm leading-relaxed mb-4">
        {service.description}                                                                            
      </p>
      {service.price && (                                                                                //price
        <p className="text-teal-600 font-bold text-lg">{service.price} SAR</p>
      )}
    </motion.div>
  );
}
