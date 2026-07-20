import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Phone, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useTranslation } from 'react-i18next';

interface AppointmentFormProps {
  onSubmit: (data: any) => Promise<void>;
}

export default function AppointmentForm({ onSubmit }: AppointmentFormProps) {
  const { t } = useTranslation();
  const [formData, setFormData] = React.useState({
    patientName: '',
    phone: '',
    date: '',
    time: '',
    condition: '',
  });
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(formData);
      setSuccess(true);
      setFormData({ patientName: '', phone: '', date: '', time: '', condition: '' });
    } catch (error) {
      console.error('Booking error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-12 rounded-3xl border border-teal-100 shadow-xl text-center"
      >
        <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-teal-600" />
        </div>
        <h2 className="text-2xl font-bold text-teal-900 mb-3">{t('booking.success')}</h2>
        <p className="text-gray-600 mb-8">
          {t('booking.subtitle')}
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="text-teal-600 font-semibold hover:underline"
        >
          {t('booking.submit')}
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white p-8 md:p-12 rounded-3xl border border-teal-100 shadow-xl"
    >
      <div className="mb-10 text-center ltr:md:text-left rtl:md:text-right">
        <h2 className="text-3xl font-bold text-teal-900 mb-2 tracking-tight">{t('booking.title')}</h2>
        <p className="text-gray-500">{t('services.bookingDesc')}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-teal-900 flex items-center gap-2">
              <User className="w-4 h-4" /> {t('booking.name')}
            </label>
            <input
              required
              type="text"
              placeholder="John Doe"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
              value={formData.patientName}
              onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-teal-900 flex items-center gap-2">
              <Phone className="w-4 h-4" /> {t('booking.phone')}
            </label>
            <input
              required
              type="tel"
              placeholder="+966 50 000 0000"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-teal-900 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> {t('booking.date')}
            </label>
            <input
              required
              type="date"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-teal-900 flex items-center gap-2">
              <Clock className="w-4 h-4" /> {t('booking.time')}
            </label>
            <input
              required
              type="time"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-teal-900 flex items-center gap-2">
            <MessageSquare className="w-4 h-4" /> {t('booking.condition')}
          </label>
          <textarea
            required
            rows={4}
            placeholder="..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all resize-none"
            value={formData.condition}
            onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={cn(
            "w-full bg-teal-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-teal-700 transition-all flex items-center justify-center gap-2",
            loading && "opacity-70 cursor-not-allowed"
          )}
        >
          {loading ? (
            "..."
          ) : (
            <>
              {t('booking.submit')} <Send className="w-5 h-5 rtl:rotate-180" />
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}
