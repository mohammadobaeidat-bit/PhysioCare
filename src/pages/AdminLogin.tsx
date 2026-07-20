import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, Mail, Lock, LogIn, AlertCircle, ArrowLeft } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '@/src/components/AuthContext';
import { useTranslation } from 'react-i18next';

export default function AdminLogin() {
  const { t, i18n } = useTranslation();
  const [email, setEmail] = React.useState('doctor@physiocare.com');
  const [password, setPassword] = React.useState('admin123');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || t('admin.loginError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white p-10 rounded-3xl border border-teal-100 shadow-2xl relative"
      >
        <button
          onClick={() => navigate('/')}
          className="absolute top-6 ltr:left-6 rtl:right-6 p-2 text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all flex items-center gap-2 text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          {t('admin.back')}
        </button>

        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Stethoscope className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-teal-900 tracking-tight">{t('admin.loginTitle')}</h2>
          <p className="text-gray-500 mt-2">{t('admin.loginSubtitle')}</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-center gap-3 text-sm font-medium border border-red-100"
          >
            <AlertCircle className="w-5 h-5 shrink-0" />
            {error}
          </motion.div>
        )}

        <form onSubmit={handleLogin} className="space-y-6 text-start">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-teal-900 flex items-center gap-2">
              <Mail className="w-4 h-4" /> {t('admin.email')}
            </label>
            <input
              required
              type="email"
              placeholder="doctor@physiocare.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-teal-900 flex items-center gap-2">
              <Lock className="w-4 h-4" /> {t('admin.password')}
            </label>
            <input
              required
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={cn(
              "w-full bg-teal-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-teal-700 transition-all flex items-center justify-center gap-3",
              loading && "opacity-70 cursor-not-allowed"
            )}
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <LogIn className="w-5 h-5 rtl:rotate-180" />
                {t('admin.loginButton')}
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-teal-50 text-center">
          <p className="text-xs text-gray-400">
            {t('admin.authorizedOnly')}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
