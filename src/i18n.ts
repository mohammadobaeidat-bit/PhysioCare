import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        services: 'Services',
        pharmacy: 'Pharmacy',
        booking: 'Book Now',
        doctorPanel: 'Doctor Panel',
        logout: 'Logout'
      },
      hero: {
        title: 'Smart Physiotherapy for a Better Life',
        subtitle: 'Advanced physical therapy programs powered by AI and specialized medical expertise.',
        cta: 'Book Your Session Now',
        consult: 'Free AI Consultation'
      },
      services: {
        title: 'Our Specialized Services',
        consultation: 'Smart Consultation',
        consultationDesc: 'Describe your symptoms and get instant AI-powered advice.',
        booking: 'Book Appointment',
        bookingDesc: 'Choose the right time and book a physiotherapy session.',
        pharmacy: 'Pharmacy',
        pharmacyDesc: 'Browse medications, medical equipment, and specialized treatments.'
      },
      whyUs: {
  title: 'Why Choose PhysioCare?',
  subtitle: 'Professional physiotherapy services focused on your recovery and well-being.',

  certified: 'Certified Specialists',
  certifiedDesc: 'Licensed physiotherapists with extensive clinical experience.',
  certifiedDetails: 'Our team follows evidence-based treatment protocols and international rehabilitation standards to ensure safe and effective care.',

  followUp: 'Continuous Follow-Up',
  followUpDesc: 'We monitor your progress throughout every stage of recovery.',
  followUpDetails: 'Patients receive regular assessments and treatment adjustments to maximize rehabilitation outcomes.',

  care: 'Patient-Centered Care',
  careDesc: 'Every treatment plan is tailored to your individual needs.',
  careDetails: 'We focus on comfort, education, and long-term recovery while providing personalized support throughout your rehabilitation journey.'
},
      booking: {
        title: 'Book Your Appointment',
        subtitle: 'Fill in the details below and we will contact you to confirm.',
        name: 'Full Name',
        phone: 'Phone Number',
        date: 'Preferred Date',
        time: 'Preferred Time',
        condition: 'Briefly describe your condition',
        submit: 'Confirm Booking',
        success: 'Appointment booked successfully! We will contact you soon.',
        error: 'Failed to book appointment. Please try again.'
      },
      chatbot: {
        title: 'AI Medical Assistant',
        placeholder: 'Describe your pain or symptoms...',
        send: 'Send',
        welcome: 'Hello! I am your AI physiotherapy assistant. How can I help you today?'
      },
      pharmacy: {
        title: 'Smart Pharmacy',
        search: 'Search for medications or equipment...',
        addToCart: 'Add to Cart',
        total: 'Total Amount',
        checkout: 'Proceed to Checkout',
        categories: {
          all: 'All Products',
          medication: 'Medication',
          equipment: 'Equipment',
          treatment: 'Treatment'
        },
        products: {
          gel: {
            name: 'Muscle Pain Relief Gel',
            desc: 'Fast relief for muscle and joint pain.'
          },
          knee: {
            name: 'Knee Support Belt',
            desc: 'Stabilizes the knee for faster recovery.'
          },
          bands: {
            name: 'Rehabilitation Resistance Bands',
            desc: 'Set of 5 resistance levels.'
          },
          tens: {
            name: 'TENS Electrotherapy Device',
            desc: 'Electrical nerve stimulation for chronic pain.'
          },
          cream: {
            name: 'Natural Warming Cream',
            desc: 'Herbal heating formula for muscle warming.'
          },
          ultrasound: {
            name: 'Ultrasound Therapy Session',
            desc: 'Deep tissue and tendon treatment.'
          }
        }
      },
      footer: {
        description: 'Leading the way in smart physiotherapy. We combine expert care with AI technology to provide the best recovery experience.',
        quickLinks: 'Quick Links',
        services: 'Our Services',
        contactUs: 'Contact Us',
        address: '123 Recovery St, Health City, HC 45678',
        rights: 'All rights reserved.',
        sportsInjury: 'Sports Injury',
        postSurgery: 'Post-Surgery Rehab',
        backNeckPain: 'Back & Neck Pain',
        neuroRehab: 'Neurological Rehab'
      },
      admin: {
        loginTitle: 'Doctor Login',
        loginSubtitle: 'Access the admin dashboard to manage appointments.',
        loginButton: 'Login',
        loginError: 'Invalid email or password.',
        email: 'Email Address',
        password: 'Password',
        back: 'Back to Home',
        authorizedOnly: 'Authorized access only. Default: doctor@physiocare.com / admin123',
        appointments: 'Appointments',
        services: 'Services',
        pharmacy: 'Pharmacy',
        logout: 'Logout',
        manageAppointments: 'Manage Appointments',
        manageServices: 'Manage Services',
        managePharmacy: 'Manage Pharmacy',
        welcome: 'Welcome back, Doctor.',
        stats: {
          total: 'Total',
          pending: 'Pending'
        },
        filters: {
          all: 'All',
          pending: 'Pending',
          accepted: 'Accepted',
          rejected: 'Rejected'
        },
        actions: {
          accept: 'Accept',
          reject: 'Reject'
        },
        deleteConfirm: 'Are you sure you want to delete this appointment?',
        noAppointments: 'No appointments found.',
        manage: 'Manage',
        manageDesc: 'You can manage',
        servicesDesc: 'your clinic services here',
        pharmacyDesc: 'your pharmacy inventory here',
        addNew: 'Add New',
        service: 'Service',
        product: 'Product'
      },
      error: {
        title: 'Something went wrong',
        unexpected: 'An unexpected error occurred.',
        reload: 'Reload Application'
      }
    }
  },
  ar: {
    translation: {
      nav: {
        home: 'الرئيسية',
        services: 'الخدمات',
        pharmacy: 'الصيدلية',
        booking: 'احجز الآن',
        doctorPanel: 'لوحة الطبيب',
        logout: 'تسجيل الخروج'
      },
      hero: {
        title: 'علاج طبيعي ذكي لحياة أفضل',
        subtitle: 'برامج علاج طبيعي متقدمة مدعومة بالذكاء الاصطناعي وخبرات طبية متخصصة.',
        cta: 'احجز جلستك الآن',
        consult: 'استشارة ذكية مجانية'
      },
      services: {
        title: 'خدماتنا المتخصصة',
        consultation: 'استشارة ذكية',
        consultationDesc: 'صف أعراضك واحصل على نصائح فورية مدعومة بالذكاء الاصطناعي.',
        booking: 'حجز موعد',
        bookingDesc: 'اختر الوقت المناسب واحجز جلسة علاج طبيعي.',
        pharmacy: 'الصيدلية',
        pharmacyDesc: 'تصفح الأدوية والمعدات الطبية والعلاجات المتخصصة.'
      },
      whyUs: {
  title: 'لماذا تختار فيزيوكير؟',
  subtitle: 'خدمات علاج طبيعي احترافية تركز على تعافيك وصحتك.',

  certified: 'أخصائيون معتمدون',
  certifiedDesc: 'معالجون طبيعيون مرخصون ويتمتعون بخبرة سريرية واسعة.',
  certifiedDetails: 'يلتزم فريقنا بأحدث المعايير العلاجية والبروتوكولات المبنية على الأدلة العلمية لضمان تقديم رعاية آمنة وفعالة.',

  followUp: 'متابعة مستمرة',
  followUpDesc: 'نراقب تقدمك خلال جميع مراحل العلاج والتعافي.',
  followUpDetails: 'يحصل المرضى على تقييمات دورية وتعديلات مستمرة على الخطة العلاجية لتحقيق أفضل النتائج الممكنة.',

  care: 'رعاية مخصصة للمريض',
  careDesc: 'يتم تصميم كل خطة علاجية بما يتناسب مع احتياجاتك الخاصة.',
  careDetails: 'نركز على راحة المريض وتوعيته ودعمه خلال رحلة التعافي لضمان أفضل تجربة علاجية ممكنة.'
},
      booking: {
        title: 'احجز موعدك',
        subtitle: 'املأ البيانات أدناه وسنتواصل معك للتأكيد.',
        name: 'الاسم الكامل',
        phone: 'رقم الهاتف',
        date: 'التاريخ المفضل',
        time: 'الوقت المفضل',
        condition: 'صف حالتك باختصار',
        submit: 'تأكيد الحجز',
        success: 'تم حجز الموعد بنجاح! سنتواصل معك قريباً.',
        error: 'فشل حجز الموعد. يرجى المحاولة مرة أخرى.'
      },
      chatbot: {
        title: 'المساعد الطبي الذكي',
        placeholder: 'صف ألمك أو أعراضك...',
        send: 'إرسال',
        welcome: 'مرحباً! أنا مساعدك الذكي للعلاج الطبيعي. كيف يمكنني مساعدتك اليوم؟'
      },
      pharmacy: {
        title: 'الصيدلية الذكية',
        search: 'ابحث عن الأدوية أو المعدات...',
        addToCart: 'أضف للسلة',
        total: 'المبلغ الإجمالي',
        checkout: 'إتمام الشراء',
        categories: {
          all: 'كل المنتجات',
          medication: 'أدوية',
          equipment: 'معدات',
          treatment: 'علاجات'
        },
        products: {
          gel: {
            name: 'جل مسكن لآلام العضلات',
            desc: 'تسكين سريع لآلام العضلات والمفاصل.'
          },
          knee: {
            name: 'حزام دعم الركبة',
            desc: 'يثبت الركبة لتعافي أسرع.'
          },
          bands: {
            name: 'أحزمة المقاومة للتأهيل',
            desc: 'مجموعة من 5 مستويات مقاومة.'
          },
          tens: {
            name: 'جهاز TENS للعلاج الكهربائي',
            desc: 'تحفيز الأعصاب الكهربائي للألم المزمن.'
          },
          cream: {
            name: 'كريم تدفئة طبيعي',
            desc: 'تركيبة عشبية لتدفئة العضلات.'
          },
          ultrasound: {
            name: 'جلسة علاج بالموجات فوق الصوتية',
            desc: 'علاج الأنسجة العميقة والأوتار.'
          }
        }
      },
      footer: {
        description: 'رائدون في العلاج الطبيعي الذكي. نجمع بين الرعاية الخبيرة وتقنية الذكاء الاصطناعي لتقديم أفضل تجربة تعافي.',
        quickLinks: 'روابط سريعة',
        services: 'خدماتنا',
        contactUs: 'اتصل بنا',
        address: '123 شارع التعافي، المدينة الصحية، 45678',
        rights: 'جميع الحقوق محفوظة.',
        sportsInjury: 'إصابات الملاعب',
        postSurgery: 'تأهيل ما بعد الجراحة',
        backNeckPain: 'آلام الظهر والرقبة',
        neuroRehab: 'التأهيل العصبي'
      },
      admin: {
        loginTitle: 'دخول الطبيب',
        loginSubtitle: 'الدخول إلى لوحة التحكم لإدارة المواعيد.',
        loginButton: 'تسجيل الدخول',
        loginError: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
        email: 'البريد الإلكتروني',
        password: 'كلمة المرور',
        back: 'العودة للرئيسية',
        authorizedOnly: 'دخول المصرح لهم فقط. الافتراضي: doctor@physiocare.com / admin123',
        appointments: 'المواعيد',
        services: 'الخدمات',
        pharmacy: 'الصيدلية',
        logout: 'تسجيل الخروج',
        manageAppointments: 'إدارة المواعيد',
        manageServices: 'إدارة الخدمات',
        managePharmacy: 'إدارة الصيدلية',
        welcome: 'مرحباً بك دكتور.',
        stats: {
          total: 'الإجمالي',
          pending: 'قيد الانتظار'
        },
        filters: {
          all: 'الكل',
          pending: 'قيد الانتظار',
          accepted: 'مقبول',
          rejected: 'مرفوض'
        },
        actions: {
          accept: 'قبول',
          reject: 'رفض'
        },
        deleteConfirm: 'هل أنت متأكد من حذف هذا الموعد؟',
        noAppointments: 'لا توجد مواعيد.',
        manage: 'إدارة',
        manageDesc: 'يمكنك إدارة',
        servicesDesc: 'خدمات عيادتك هنا',
        pharmacyDesc: 'مخزون الصيدلية هنا',
        addNew: 'إضافة جديد',
        service: 'خدمة',
        product: 'منتج'
      },
      error: {
        title: 'حدث خطأ ما',
        unexpected: 'حدث خطأ غير متوقع.',
        reload: 'إعادة تحميل التطبيق'
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  });

// Handle RTL
i18n.on('languageChanged', (lng) => {
  document.dir = lng === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lng;
});

// Set initial direction
document.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
document.documentElement.lang = i18n.language;

export default i18n;
