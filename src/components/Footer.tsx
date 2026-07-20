import { Stethoscope, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';      //استيراد الأيقونة
import { useTranslation } from 'react-i18next';

export default function Footer() {                 //Create Footer component
  const { t } = useTranslation();                  
  return (
    <footer className="bg-teal-900 text-teal-50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 text-start">
          <div className="space-y-4">                                              
            <div className="flex items-center gap-2">
              <div className="bg-teal-600 p-1.5 rounded-lg">
                <Stethoscope className="w-6 h-6 text-white" />                   
              </div>
              <span className="font-bold text-xl text-white tracking-tight">PhysioCare</span>
            </div>
            <p className="text-teal-200 text-sm leading-relaxed">                            
              {t('footer.description')}
            </p>
            <div className="flex gap-4 pt-2">
              <Facebook className="w-5 h-5 text-teal-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-teal-400 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-teal-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">{t('footer.quickLinks')}</h3>              
            <ul className="space-y-3 text-sm">
              <li><a href="/" className="hover:text-teal-400 transition-colors">{t('nav.home')}</a></li>
              <li><a href="/consultation" className="hover:text-teal-400 transition-colors">{t('nav.consultation')}</a></li>
              <li><a href="/book" className="hover:text-teal-400 transition-colors">{t('nav.book')}</a></li>
              <li><a href="/pharmacy" className="hover:text-teal-400 transition-colors">{t('nav.pharmacy')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">{t('footer.services')}</h3>                
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-teal-400 transition-colors">{t('footer.sportsInjury')}</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">{t('footer.postSurgery')}</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">{t('footer.backNeckPain')}</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">{t('footer.neuroRehab')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">{t('footer.contactUs')}</h3>               
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-400 shrink-0" />
                <span>{t('footer.address')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-400 shrink-0" />
                <span dir="ltr">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-teal-400 shrink-0" />
                <span>contact@physiocare.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-teal-800 pt-8 text-center text-xs text-teal-400">
          <p>© {new Date().getFullYear()} PhysioCare. {t('footer.rights')}</p>                  
        </div> 
      </div>
    </footer>
  );
}
