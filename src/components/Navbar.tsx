import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Stethoscope, Menu, X, User, Globe } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
  };

  const navItems = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.services'), path: '/consultation' },
    { name: t('nav.booking'), path: '/book' },
    { name: t('nav.pharmacy'), path: '/pharmacy' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-teal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-teal-600 p-1.5 rounded-lg">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-teal-900 tracking-tight">PhysioCare</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-teal-600",
                  location.pathname === item.path ? "text-teal-600" : "text-gray-600"
                )}
              >
                {item.name}
              </Link>
            ))}
            
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-teal-600 transition-colors px-3 py-1.5 rounded-lg hover:bg-teal-50"
            >
              <Globe className="w-4 h-4" />
              {i18n.language === 'en' ? 'العربية' : 'English'}
            </button>

            <Link
              to="/admin/login"
              className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-teal-700 transition-all shadow-sm"
            >
              <User className="w-4 h-4" />
              {t('nav.doctorPanel')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="text-gray-600 hover:text-teal-600 p-2"
            >
              <Globe className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-teal-600 p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-teal-50 py-4 px-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={cn(
                "block px-3 py-2 rounded-md text-base font-medium",
                location.pathname === item.path
                  ? "bg-teal-50 text-teal-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-teal-600"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/admin/login"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-teal-600 text-white px-4 py-3 rounded-xl text-base font-medium hover:bg-teal-700 mt-4"
          >
            {t('nav.doctorPanel')}
          </Link>
        </div>
      )}
    </nav>
  );
}
