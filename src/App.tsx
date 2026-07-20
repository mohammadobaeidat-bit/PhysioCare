import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';
import Home from '@/src/pages/Home';
import AdminLogin from '@/src/pages/AdminLogin';
import AdminDashboard from '@/src/pages/AdminDashboard';
import Chatbot from '@/src/components/Chatbot';
import AppointmentForm from '@/src/components/AppointmentForm';
import Pharmacy from '@/src/components/Pharmacy';
import { AuthProvider, useAuth } from '@/src/components/AuthContext';
import { useTranslation } from 'react-i18next';

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAdmin, loading } = useAuth();
  
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-12 h-12 border-4 border-teal-100 border-t-teal-600 rounded-full animate-spin"></div>
    </div>
  );
  
  if (!isAdmin) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
};

function AppContent() {
  const { t } = useTranslation();
  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-teal-100 selection:text-teal-900">
        <Routes>
          {/* Admin Routes (No Navbar/Footer) */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin" 
            element={<Navigate to="/admin/dashboard" replace />} 
          />

          {/* Patient Routes (With Navbar/Footer) */}
          <Route
            path="*"
            element={
              <>
                <Navbar />
                <main className="flex-grow">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/consultation" element={
                      <div className="max-w-4xl mx-auto px-4 py-16">
                        <div className="text-center mb-12">
                          <h1 className="text-4xl font-bold text-teal-900 mb-4 tracking-tight leading-tight">{t('chatbot.title')}</h1>
                          <p className="text-gray-500 max-w-2xl mx-auto">{t('chatbot.welcome')}</p>
                        </div>
                        <Chatbot />
                      </div>
                    } />
                    <Route path="/book" element={
                      <div className="max-w-4xl mx-auto px-4 py-16">
 <AppointmentForm onSubmit={async (data) => {
  try {
    const response = await fetch('http://localhost:5000/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      // إظهار رسالة الخطأ في حال كان الموعد محجوزاً
      alert(result.message || 'فشل في حجز الموعد');
      return;
    }

    alert('تم حجز الموعد بنجاح!');
  } catch (error) {
    console.error('Error:', error);
    alert('حدث خطأ، تأكد من تشغيل السيرفر');
  }
}} />
                      </div>
                    } />
                    <Route path="/pharmacy" element={
                      <div className="max-w-7xl mx-auto px-4 py-16">
                        <Pharmacy />
                      </div>
                    } />
                  </Routes>
                </main>
                <Footer />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
