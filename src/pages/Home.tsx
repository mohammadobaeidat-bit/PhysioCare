import React, { useState } from 'react';
import Hero from '@/src/components/Hero';
import ServiceCard from '@/src/components/ServiceCard';
import AppointmentForm from '@/src/components/AppointmentForm';
import Chatbot from '@/src/components/Chatbot';
import Pharmacy from '@/src/components/Pharmacy';
import { Service } from '@/src/types';
import { motion } from 'motion/react';
import { Shield, Clock, Heart } from 'lucide-react';
import { appointmentService } from '@/src/services/appointmentService';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const { t } = useTranslation();
  const [selectedWhyUs, setSelectedWhyUs] = useState<number | null>(null);

  const SERVICES: Service[] = [
    {
      id: '1',
      title: t('services.consultation'),
      description: t('services.consultationDesc'),
      icon: 'MessageSquare'
    },
    {
      id: '2',
      title: t('services.booking'),
      description: t('services.bookingDesc'),
      icon: 'Calendar'
    },
    {
      id: '3',
      title: t('services.pharmacy'),
      description: t('services.pharmacyDesc'),
      icon: 'Pill'
    },
  ];

  const WHY_US = [
  {
    icon: Shield,
    title: t('whyUs.certified'),
    desc: t('whyUs.certifiedDesc'),
    details: t('whyUs.certifiedDetails')
  },
  {
    icon: Clock,
    title: t('whyUs.followUp'),
    desc: t('whyUs.followUpDesc'),
    details: t('whyUs.followUpDetails')
  },
  {
    icon: Heart,
    title: t('whyUs.care'),
    desc: t('whyUs.careDesc'),
    details: t('whyUs.careDetails')
  },
];

  const handleBooking = async (data: any) => {
    await appointmentService.create(data);
  };

  return (
    <div className="space-y-24 pb-24">
      <Hero />

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-teal-900 tracking-tight mb-4">
            {t('services.title')}
          </h2>
          <div className="w-20 h-1.5 bg-teal-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={idx}
            />
          ))}
        </div>
      </section>

      {/* Why Us Section */}
      <section className="bg-teal-50/50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-teal-900 tracking-tight mb-4">
              {t('whyUs.title')}
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              {t('whyUs.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {WHY_US.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                onClick={() =>
                  setSelectedWhyUs(
                    selectedWhyUs === idx ? null : idx
                  )
                }
                className="text-center space-y-4 cursor-pointer"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-lg text-teal-600 transition-all duration-300 hover:scale-110">
                  <item.icon className="w-8 h-8" />
                </div>

                <h3 className="text-xl font-bold text-teal-900">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>

                {selectedWhyUs === idx && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 bg-white p-5 rounded-xl shadow-lg border border-teal-100"
                  >
                    <p className="text-gray-700 leading-relaxed">
                      {item.details}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation & Booking Section */}
      <section
        id="consultation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
      >
        <div className="space-y-8">
          <div className="space-y-4 text-start">
            <span className="text-teal-600 font-bold text-sm uppercase tracking-widest">
              {t('chatbot.badge')}
            </span>

            <h2 className="text-4xl font-bold text-teal-900 tracking-tight">
              {t('chatbot.title')}
            </h2>

            <p className="text-gray-500 leading-relaxed">
              {t('chatbot.welcome')}
            </p>
          </div>

          <Chatbot />
        </div>

        <div className="space-y-8">
          <div className="space-y-4 text-start">
            <span className="text-teal-600 font-bold text-sm uppercase tracking-widest">
              {t('booking.badge')}
            </span>

            <h2 className="text-4xl font-bold text-teal-900 tracking-tight">
              {t('booking.title')}
            </h2>

            <p className="text-gray-500 leading-relaxed">
              {t('booking.subtitle')}
            </p>
          </div>

          <AppointmentForm onSubmit={handleBooking} />
        </div>
      </section>

      {/* Pharmacy Section */}
      <section
        id="pharmacy"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <Pharmacy />
      </section>
    </div>
  );
}