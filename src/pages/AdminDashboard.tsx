import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, Users, CheckCircle, XCircle, Clock, 
  Trash2, Edit, LogOut, ChevronRight, Search, Filter,
  Stethoscope, Activity, Package, Pill, Plus, MoreVertical
} from 'lucide-react';
import { Appointment, AppointmentStatus, Service, Product } from '@/src/types';
import { cn } from '@/src/lib/utils';
import { format } from 'date-fns';
import { appointmentService } from '@/src/services/appointmentService';
import { useAuth } from '@/src/components/AuthContext';
import { useTranslation } from 'react-i18next';

export default function AdminDashboard() {
  const { t, i18n } = useTranslation();
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
  const [activeTab, setActiveTab] = React.useState<'appointments' | 'services' | 'pharmacy'>('appointments');
  const [filterStatus, setFilterStatus] = React.useState<AppointmentStatus | 'all'>('all');
  const [showServiceForm, setShowServiceForm] = React.useState(false);
const [serviceLoading, setServiceLoading] = React.useState(false);
const [serviceForm, setServiceForm] = React.useState({
  title: '',
  description: '',
  icon: 'Activity',
  price: '',
  category: 'treatment',
  image: '',
});
  const { logout } = useAuth();
  const navigate = useNavigate();

  const fetchAppointments = React.useCallback(async () => {
    try {
      const data = await appointmentService.getAll(filterStatus);
      setAppointments(data);
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
    }
  }, [filterStatus]);

  React.useEffect(() => {
    fetchAppointments();
    // Poll every 30 seconds for new appointments
    const interval = setInterval(fetchAppointments, 30000);
    return () => clearInterval(interval);
  }, [fetchAppointments]);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const updateStatus = async (id: string, status: AppointmentStatus) => {
    await appointmentService.updateStatus(id, status);
    fetchAppointments();
  };

  const deleteAppointment = async (id: string) => {
    if (window.confirm(t('admin.deleteConfirm'))) {
      await appointmentService.delete(id);
      fetchAppointments();
    }
  };
const handleServiceInputChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
) => {
  const { name, value } = e.target;
  setServiceForm((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const handleCreateService = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    setServiceLoading(true);

    const token = localStorage.getItem('token');

    const res = await fetch('http://localhost:5000/api/services', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : '',
      },
      body: JSON.stringify({
  title: serviceForm.title,
  description: serviceForm.description,
  icon: serviceForm.icon || 'Activity',
  price: Number(serviceForm.price),
  category:
    activeTab === 'pharmacy'
      ? 'medication'
      : serviceForm.category || 'treatment',
  image: serviceForm.image,
}),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || data.error || 'فشل في إضافة الخدمة');
      return;
    }

    alert('تمت إضافة الخدمة بنجاح');

    setServiceForm({
  title: '',
  description: '',
  icon: 'Activity',
  price: '',
  category: activeTab === 'pharmacy' ? 'medication' : 'treatment',
  image: '',
});

    setShowServiceForm(false);
  } catch (error) {
    console.error('Create service error:', error);
    alert('حدث خطأ أثناء إضافة الخدمة');
  } finally {
    setServiceLoading(false);
  }
};
  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'pending').length,
    accepted: appointments.filter(a => a.status === 'accepted').length,
  };

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-white border-r border-teal-100 flex flex-col sticky top-0 h-auto md:h-screen z-40 shadow-sm">
        <div className="p-8 flex items-center gap-3 border-b border-teal-50">
          <div className="bg-teal-600 p-2 rounded-xl shadow-lg">
            <Stethoscope className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-xl text-teal-900 tracking-tight">PhysioCare</span>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          <button
            onClick={() => setActiveTab('appointments')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all",
              activeTab === 'appointments' ? "bg-teal-600 text-white shadow-lg shadow-teal-100" : "text-gray-500 hover:bg-teal-50 hover:text-teal-600"
            )}
          >
            <Calendar className="w-5 h-5" /> {t('admin.appointments')}
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all",
              activeTab === 'services' ? "bg-teal-600 text-white shadow-lg shadow-teal-100" : "text-gray-500 hover:bg-teal-50 hover:text-teal-600"
            )}
          >
            <Activity className="w-5 h-5" /> {t('admin.services')}
          </button>
          <button
            onClick={() => setActiveTab('pharmacy')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all",
              activeTab === 'pharmacy' ? "bg-teal-600 text-white shadow-lg shadow-teal-100" : "text-gray-500 hover:bg-teal-50 hover:text-teal-600"
            )}
          >
            <Pill className="w-5 h-5" /> {t('admin.pharmacy')}
          </button>
        </nav>

        <div className="p-6 border-t border-teal-50">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-5 h-5 rtl:rotate-180" /> {t('admin.logout')}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto text-start">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-teal-900 tracking-tight">
              {activeTab === 'appointments' && t('admin.manageAppointments')}
              {activeTab === 'services' && t('admin.manageServices')}
              {activeTab === 'pharmacy' && t('admin.managePharmacy')}
            </h1>
            <p className="text-gray-500 mt-1">{t('admin.welcome')}</p>
          </div>

          {activeTab === 'appointments' && (
            <div className="flex gap-4">
              <div className="bg-white px-6 py-3 rounded-2xl border border-teal-100 shadow-sm flex items-center gap-4">
                <div className="text-center">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">{t('admin.stats.total')}</p>
                  <p className="text-xl font-bold text-teal-900">{stats.total}</p>
                </div>
                <div className="w-px h-8 bg-teal-50"></div>
                <div className="text-center">
                  <p className="text-[10px] uppercase font-bold text-teal-400 tracking-widest">{t('admin.stats.pending')}</p>
                  <p className="text-xl font-bold text-teal-600">{stats.pending}</p>
                </div>
              </div>
            </div>
          )}
        </header>

        {activeTab === 'appointments' && (
          <div className="space-y-8">
            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              {['all', 'pending', 'accepted', 'rejected'].map(status => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status as any)}
                  className={cn(
                    "px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border",
                    filterStatus === status 
                      ? "bg-teal-900 text-white border-teal-900 shadow-md" 
                      : "bg-white text-gray-400 border-gray-100 hover:border-teal-200 hover:text-teal-600"
                  )}
                >
                  {t(`admin.filters.${status}`)}
                </button>
              ))}
            </div>

            {/* Appointment List */}
            <div className="grid grid-cols-1 gap-4">
              <AnimatePresence mode="popLayout">
                {appointments.map((app) => (
                  <motion.div
                    layout
                    key={app.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-white p-6 rounded-3xl border border-teal-50 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row items-start md:items-center gap-6 group"
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                      app.status === 'pending' ? "bg-amber-50 text-amber-600" :
                      app.status === 'accepted' ? "bg-teal-50 text-teal-600" : "bg-red-50 text-red-600"
                    )}>
                      {app.status === 'pending' ? <Clock className="w-6 h-6" /> :
                       app.status === 'accepted' ? <CheckCircle className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                    </div>

                    <div className="flex-1 min-w-0 text-start">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-bold text-teal-900 truncate">{app.patientName}</h3>
                        <span className={cn(
                          "text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full",
                          app.status === 'pending' ? "bg-amber-100 text-amber-700" :
                          app.status === 'accepted' ? "bg-teal-100 text-teal-700" : "bg-red-100 text-red-700"
                        )}>
                          {t(`admin.filters.${app.status}`)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 flex items-center gap-4">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {app.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {app.time}</span>
                        <span className="flex items-center gap-1"> {app.phone}</span>
                      </p>
                      <p className="text-sm text-gray-600 mt-3 line-clamp-1 italic">"{app.condition}"</p>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto mt-4 md:mt-0">
                      {app.status === 'pending' && (
                        <>
                          <button
                            onClick={() => updateStatus(app.id, 'accepted')}
                            className="flex-1 md:flex-none bg-teal-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-teal-700 transition-all shadow-sm"
                          >
                            {t('admin.actions.accept')}
                          </button>
                          <button
                            onClick={() => updateStatus(app.id, 'rejected')}
                            className="flex-1 md:flex-none bg-white text-red-500 border border-red-100 px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-50 transition-all shadow-sm"
                          >
                            {t('admin.actions.reject')}
                          </button>
                        </>
                      )}
                      <button 
                        onClick={() => deleteAppointment(app.id)}
                        className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {appointments.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-teal-100">
                  <Calendar className="w-12 h-12 text-teal-100 mx-auto mb-4" />
                  <p className="text-gray-400 font-medium">{t('admin.noAppointments')}</p>
                </div>
              )}
            </div>
          </div>
        )}

       {(activeTab === 'services' || activeTab === 'pharmacy') && (
  <div className="bg-white rounded-3xl border border-teal-100 p-8">
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
      <div>
        <h3 className="text-2xl font-bold text-teal-900">
          {activeTab === 'services' ? 'إدارة الخدمات' : 'إدارة الصيدلية'}
        </h3>
        <p className="text-gray-500 mt-2">
          {activeTab === 'services'
            ? 'يمكنك إضافة خدمات جديدة للمركز من هنا.'
            : 'يمكنك إضافة منتجات الصيدلية من هنا.'}
        </p>
      </div>

      <button
        onClick={() => {
  setShowServiceForm((prev) => !prev);
  setServiceForm((prev) => ({
    ...prev,
    category: activeTab === 'pharmacy' ? 'medication' : 'treatment',
    icon: activeTab === 'pharmacy' ? 'Pill' : 'Activity',
  }));
}}
        className="bg-teal-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-teal-700 transition-all"
      >
        {showServiceForm
          ? 'إغلاق النموذج'
          : activeTab === 'services'
          ? 'إضافة خدمة جديدة'
          : 'إضافة منتج جديد'}
      </button>
    </div>

    {showServiceForm && (
      <form
        onSubmit={handleCreateService}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
      >
        <input
          type="text"
          name="title"
          value={serviceForm.title}
          onChange={handleServiceInputChange}
          placeholder={activeTab === 'services' ? 'اسم الخدمة' : 'اسم المنتج'}
          className="border border-teal-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
          required
        />

        <input
          type="number"
          name="price"
          value={serviceForm.price}
          onChange={handleServiceInputChange}
          placeholder="السعر"
          className="border border-teal-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
          required
        />

        <input
          type="text"
          name="icon"
          value={serviceForm.icon}
          onChange={handleServiceInputChange}
          placeholder="الأيقونة مثل Activity أو Pill"
          className="border border-teal-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />

        <select
          name="category"
          value={serviceForm.category}
          onChange={handleServiceInputChange}
          className="border border-teal-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
        >
          <option value="treatment">علاج</option>
          <option value="equipment">معدات</option>
          <option value="medication">أدوية</option>
        </select>

        <input
          type="text"
          name="image"
          value={serviceForm.image}
          onChange={handleServiceInputChange}
          placeholder="رابط الصورة"
          className="md:col-span-2 border border-teal-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />

        <textarea
          name="description"
          value={serviceForm.description}
          onChange={handleServiceInputChange}
          placeholder="وصف الخدمة"
          rows={4}
          className="md:col-span-2 border border-teal-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
          required
        />

        <div className="md:col-span-2 flex gap-3">
          <button
            type="submit"
            disabled={serviceLoading}
            className="bg-teal-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-teal-700 transition-all disabled:opacity-50"
          >
            {serviceLoading
              ? 'جاري الإضافة...'
              : activeTab === 'services'
              ? 'حفظ الخدمة'
              : 'حفظ المنتج'}
          </button>

          <button
            type="button"
            onClick={() => setShowServiceForm(false)}
            className="bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all"
          >
            إلغاء
          </button>
        </div>
      </form>
    )}

    {!showServiceForm && (
      <div className="text-center py-20 border border-dashed border-teal-100 rounded-2xl">
        <Plus className="w-12 h-12 text-teal-100 mx-auto mb-4" />
        <h4 className="text-lg font-bold text-teal-900 mb-2">
          {activeTab === 'services' ? 'إضافة خدمة جديدة' : 'إضافة منتج جديد'}
        </h4>
        <p className="text-gray-400">
          اضغط على الزر بالأعلى لفتح نموذج الإضافة.
        </p>
      </div>
    )}
  </div>
)}
      </main>
    </div>
  );
}
