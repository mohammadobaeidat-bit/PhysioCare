import { motion } from 'motion/react';            //Animations
import { Link } from 'react-router-dom';          //To navigate between pages
import { ArrowRight } from 'lucide-react';        //Arrow icon
import { useTranslation } from 'react-i18next';   //Translation
 
export default function Hero() {                  //create Hero component
  const { t } = useTranslation();

  return (
    <div className="relative min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
  className="w-full h-full bg-cover bg-center"
  style={{
    backgroundImage: "url('https://i.pinimg.com/736x/56/d4/50/56d450e7676d2d899fb848318dd91c4c.jpg')"
  }}
></div>
        <div className="absolute inset-0 bg-teal-900/40 backdrop-blur-[2px]"></div>       //overlay
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div                                                                       //Animation
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}                 //مدة الحركة
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
            {t('hero.title')}                                               
          </h1>
          <p className="text-lg md:text-xl text-teal-50 mb-10 max-w-2xl mx-auto font-light">
            {t('hero.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/consultation"
              className="w-full sm:w-auto bg-teal-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-teal-700 transition-all shadow-xl flex items-center justify-center gap-2 group"
            >
              {t('hero.consult')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
            </Link>
            <Link
              to="/book"
              className="w-full sm:w-auto bg-white text-teal-900 px-8 py-4 rounded-full font-semibold hover:bg-teal-50 transition-all shadow-xl"
            >
              {t('hero.cta')}
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
