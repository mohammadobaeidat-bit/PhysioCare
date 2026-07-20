export interface ChatRule {
  id: string;
  keywords: string[];
  arKeywords: string[];
  answers: {
    en: string;
    ar: string;
  };
}

export const chatbotRules: ChatRule[] = [
  {
    id: "appointments",
    keywords: ["book", "appointment", "schedule", "reservation", "reserve", "visit", "slot"],
    arKeywords: ["حجز", "موعد", "مواعيد", "زيارة", "حجز موعد"],
    answers: {
      en: "To book an appointment at PhysioCare:\n1. Navigate to our website homepage.\n2. Scroll down or click 'Book Now' to go to the **Appointment Booking** section.\n3. Fill in your name, phone number, preferred date, time slot, and a brief description of your condition.\n4. Click 'Submit Booking'. Our administrative team will review it and confirm with you soon via phone.\n\n*Disclaimer: Please ensure your phone number is correct so we can reach you.*",
      ar: "لحجز موعد في فيزيوكير (PhysioCare):\n1. اذهب إلى الصفحة الرئيسية للموقع.\n2. انتقل لأسفل أو انقر على 'احجز الآن' للوصول إلى قسم **حجز المواعيد**.\n3. أدخل اسمك، ورقم هاتفك، والتاريخ المفضل، والوقت، ووصفاً موجزاً لحالتك.\n4. انقر على 'إرسال الحجز'. سيقوم فريقنا بمراجعة طلبك وتأكيده معك قريباً عبر الهاتف.\n\n*تنبيه: يرجى التأكد من صحة رقم الهاتف لنتمكن من التواصل معك.*"
    }
  },
  {
    id: "working_hours",
    keywords: ["hours", "opening", "timing", "open", "close", "time", "clock", "work", "schedule"],
    arKeywords: ["ساعات", "اوقات", "مفتوح", "مغلق", "عمل", "ساعات العمل", "دوام", "مواعيد"],
    answers: {
      en: "Our clinic working hours are:\n- **Monday to Friday:** 8:00 AM - 8:00 PM\n- **Saturday:** 9:00 AM - 4:00 PM\n- **Sunday:** Closed for weekly rest. \n\n*We recommend booking appointments in advance as walk-in slots are highly limited.*",
      ar: "ساعات العمل الرسمية في العيادة هي:\n- **من الإثنين إلى الجمعة:** 8:00 صباحاً - 8:00 مساءً\n- **السبت:** 9:00 صباحاً - 4:00 مساءً\n- **الأحد:** مغلق (العطلة الأسبوعية).\n\n*ننصح بحجز المواعيد مسبقاً لأن الفترات المتاحة بدون حجز مسبق محدودة للغاية.*"
    }
  },
  {
    id: "back_pain",
    keywords: ["back", "spine", "lumbar", "sciatica", "disc", "lumbago"],
    arKeywords: ["الظهر", "العمود", "الفقري", "دسك", "ديسك", "عرق النسا", "أسفل الظهر", "ظهر"],
    answers: {
      en: "Lower back pain is one of the most common conditions we treat at PhysioCare.\n\n**Initial Self-Management Tips:**\n1. **Gentle Movement:** Avoid complete bed rest. Walking gently helps maintain blood flow.\n2. **Postural Awareness:** Avoid slouching. Rest with a pillow behind your knees when lying down.\n3. **Heat or Ice:** Apply heating pads or ice packs for 15-20 minutes to reduce muscle spasms.\n\n**Common Exercises:** Gentle cat-cow stretches, bird-dogs, and glute bridges.\n\n*Disclaimer: If you experience radiating leg pain, numbness, or loss of bowel/bladder control, seek immediate medical attention.*",
      ar: "آلام أسفل الظهر هي واحدة من أكثر الحالات شيوعاً التي نعالجها في فيزيوكير.\n\n**نصائح أولية للتعامل مع الألم:**\n1. **الحركة اللطيفة:** تجنب الراحة التامة في الفراش. يساعد المشي الخفيف في تنشيط الدورة الدموية.\n2. **الوعي بالوضعية:** تجنب الانحناء. ضع وسادة خلف ركبتيك عند الاستلقاء.\n3. **الحرارة أو الجليد:** ضع كمادات دافئة أو باردة لمدة 15-20 دقيقة لتقليل تشنجات العضلات.\n\n**تمارين شائعة:** تمرين القطة والكلب (Cat-Cow)، تمرين الكلب الطائر (Bird-Dog)، وجسر الأرداف (Glute Bridge).\n\n*تنبيه: إذا كنت تعاني من ألم يمتد إلى الساق، أو تنميل، أو فقدان السيطرة على الأمعاء/المثانة، فيرجى استشارة الطبيب فوراً.*"
    }
  },
  {
    id: "neck_pain",
    keywords: ["neck", "cervical", "stiff", "stiffness", "naped"],
    arKeywords: ["الرقبة", "العنق", "تشنج الرقبة", "رقبة", "تصلب"],
    answers: {
      en: "Neck pain is often associated with poor ergonomics, stress, or muscle strain.\n\n**Key Recommendations:**\n1. **Adjust Your Screen:** Ensure your computer monitor or phone is at eye level to prevent 'text neck'.\n2. **Micro-breaks:** Take a 2-minute break every 30 minutes of sitting to gently roll your shoulders and neck.\n3. **Gentle Stretches:** Perform gentle chin tucks (pulling your head straight back to align with your spine).\n\n*Disclaimer: Persistent neck pain accompanied by tingling or weakness down your arms needs professional clinical evaluation.*",
      ar: "غالباً ما ترتبط آلام الرقبة بالوضعية الخاطئة أثناء العمل، أو الإجهاد، أو إجهاد العضلات.\n\n**توصيات رئيسية:**\n1. **ضبط الشاشة:** تأكد من أن شاشة الكمبيوتر أو الهاتف في مستوى العين لتجنب انحناء الرقبة المستمر.\n2. **فترات راحة قصيرة:** خذ قسطاً من الراحة لمدة دقيقتين كل 30 دقيقة من الجلوس لتدوير كتفيك ورقبتك بلطف.\n3. **تمارين إطالة خفيفة:** قم بتمرين سحب الذقن للداخل (Chin Tucks) لمواءمة رأسك مع العمود الفقري بلطف.\n\n*تنبيه: آلام الرقبة المستمرة المصحوبة بوخز أو ضعف يمتد إلى الذراعين تتطلب تقييماً طبياً فورياً.*"
    }
  },
  {
    id: "knee_pain",
    keywords: ["knee", "kneecap", "ligament", "meniscus", "patella", "acl", "mcl"],
    arKeywords: ["الركبة", "الركبه", "غضروف", "رباط", "الرباط الصليبي", "صابونة"],
    answers: {
      en: "Knee pain can stem from ligament strains, meniscus injuries, osteoarthritis, or overuse.\n\n**Practical Management:**\n1. **P.R.I.C.E. Principle:** Protect the joint, Rest from painful activities, Ice for 15 minutes, Compress gently with an elastic bandage, and Elevate the leg.\n2. **Avoid Full Inactivity:** Keep moving your ankle and performing straight leg raises to support the quadriceps without compounding joint load.\n3. **Footwear:** Ensure you are using supportive, cushioned shoes during walks.\n\n*Disclaimer: Sudden inability to bear weight or loud popping noises require physical orthopedic screening.*",
      ar: "يمكن أن تنتج آلام الركبة عن إجهاد الأربطة، أو إصابات الغضروف المفصلي، أو خشونة المفاصل، أو الاستخدام المفرط.\n\n**إرشادات علاجية:**\n1. **مبدأ الراحة والثلج:** حماية المفصل، إراحة الساق من الأنشطة المؤلمة، وضع الثلج لمدة 15 دقيقة، لفها بضمادة مرنة بلطف، ورفع الساق.\n2. **تجنب الخمول التام:** استمر في تحريك كاحلك والقيام بتمارين رفع الساق المستقيمة لتقوية عضلات الفخذ دون زيادة العبء على المفصل.\n3. **الأحذية:** تأكد من استخدام أحذية مريحة وداعمة أثناء المشي.\n\n*تنبيه: عدم القدرة المفاجئة على تحمل الوزن على الركبة أو سماع صوت طقطقة قوي يتطلب فحصاً طبياً فورياً.*"
    }
  },
  {
    id: "sports_injuries",
    keywords: ["sports", "injury", "sprain", "strain", "football", "athlete", "tennis", "runner"],
    arKeywords: ["رياضة", "اصابة", "إصابة", "إصابات", "تمزق", "التواء", "رياضية", "كرة", "لاعب"],
    answers: {
      en: "Our Sports Rehabilitation program focuses on helping athletes recover safely and reach peak performance.\n\n**Common Injuries Covered:**\n- Ankle sprains and ligament strains\n- Runner's knee and shin splints\n- Rotator cuff strains and tennis elbow\n- Post-operative ligament reconstruction therapy (e.g., ACL tears)\n\n*Our approach includes specialized biomechanics evaluations and progressive agility conditioning.*",
      ar: "يركز برنامج تأهيل الإصابات الرياضية لدينا على مساعدة الرياضيين على التعافي بأمان والوصول إلى ذروة الأداء.\n\n**الإصابات الشائعة المشمولة بالعلاج:**\n- التواء الكاحل وإجهاد الأربطة\n- ركبة العداء وآلام قصبة الساق\n- تمزق الكفة المدورة للكتف ومرفق التنس\n- إعادة التأهيل بعد جراحات الأربطة (مثل قطع الرباط الصليبي ACL)\n\n*يتضمن أسلوبنا تقييم الحركة الميكانيكية الحيوية وتمارين التوازن والرشاقة التقدمية.*"
    }
  },
  {
    id: "exercises",
    keywords: ["exercise", "stretching", "strength", "movement", "workout", "stretch"],
    arKeywords: ["تمارين", "تمرين", "تمدد", "تطويل", "تقوية", "حركية", "مجهود"],
    answers: {
      en: "Safe movements are fundamental to musculoskeletal rehabilitation.\n\n**General Guidelines:**\n1. **Painless Range:** Always execute stretches and strengthening routines within a pain-free range of motion.\n2. **Consistency Over Intensity:** Doing 10 minutes of gentle exercise daily is far more effective than an intense, single 60-minute session per week.\n3. **Breathe:** Never hold your breath during stretches; breathe fully and slowly in through your nose and out through your mouth.\n\n*Please refer to our Catalog or book a custom session to receive a home exercise program tailored to your unique anatomical path.*",
      ar: "الحركات الآمنة والمنظمة هي الركيزة الأساسية للتعافي وتأهيل العضلات.\n\n**إرشادات عامة:**\n1. **المدى غير المؤلم:** قم دائماً بأداء تمارين الإطالة والتقوية ضمن مدى حركة خالٍ من الألم التام أو الحاد.\n2. **الاستمرارية أهم من الكثافة:** ممارسة تمارين لطيفة لمدة 10 دقائق يومياً أكثر فاعلية بكثير من جلسة مكثفة واحدة مدتها ساعة أسبوعياً.\n3. **التنفس:** لا تحبس نفسك أبداً أثناء أداء التمارين؛ تنفس بعمق وبطء من الأنف والزفير من الفم.\n\n*يرجى تصفح دليل الخدمات لدينا أو حجز جلسة خاصة للحصول على برنامج مخصص لحالتك.*"
    }
  },
  {
    id: "recovery_time",
    keywords: ["recovery", "duration", "long", "heal", "time", "sessions", "many"],
    arKeywords: ["شفاء", "تعافي", "مدة", "وقت", "جلسة", "كم تحتاج", "فترة"],
    answers: {
      en: "Recovery duration varies significantly based on injury type, tissue biology, and clinical compliance:\n- **Soft-tissue micro-strain:** 2 to 4 weeks.\n- **Moderate ligament tendon strains:** 6 to 12 weeks.\n- **Post-operative bone fractures:** 3 to 6 months.\n- **Chronic persistent musculoskeletal conditions:** Ongoing gradual maintenance routines.\n\n*An initial assessment by a PhysioCare expert is essential to establish your precise therapeutic projections.*",
      ar: "تختلف مدة التعافي والشفاء بشكل كبير بناءً على نوع الإصابة، وطبيعة الأنسجة، ومدى الالتزام بالتعليمات:\n- **إجهاد الأنسجة الرخوة الطفيف:** من 2 إلى 4 أسابيع.\n- **تمزق الأربطة والأوتار المتوسط:** من 6 إلى 12 أسبوعاً.\n- **التعافي بعد جراحة الكسور والعظام:** من 3 إلى 6 أشهر.\n- **حالات العضلات والمفاصل المزمنة:** تحتاج لإجراء تمارين صيانة دورية وتدريجية مستمرة.\n\n*التقييم الأولي من قبل خبراء فيزيوكير ضروري لوضع خطة وجدول زمني دقيق للتعافي.*"
    }
  },
  {
    id: "services",
    keywords: ["services", "treat", "help", "clinic", "offer", "catalog", "therapy"],
    arKeywords: ["خدمات", "علاج", "العيادة", "عرض", "دليل", "علاجات", "المتوفرة"],
    answers: {
      en: "PhysioCare provides state-of-the-art rehabilitation treatments under specialist supervision including:\n1. **Manual Therapy:** Hands-on joint and soft tissue mobilization.\n2. **Sports Injury Rehabilitation:** Targeted conditioning to return to competition.\n3. **Post-Operative Recovery:** Structured progressive templates after orthopedic surgeries.\n4. **Chronic Pain Management:** Multidisciplinary treatment to maximize biomechanical function and ease discomfort.\n\n*You can view service specifics on our Catalog section.*",
      ar: "توفر عيادة فيزيوكير أحدث العلاجات التأهيلية تحت إشراف أخصائيين متميزين، وتشمل:\n1. **العلاج اليدوي:** تعبئة المفاصل وتدليك الأنسجة الرخوة يدوياً.\n2. **تأهيل الإصابات الرياضية:** برامج مخصصة لمساعدة الرياضيين على العودة للملاعب.\n3. **التعافي بعد العمليات الجراحية:** خطط مدروسة للتعافي بعد جراحات العظام والمفاصل.\n4. **علاج الآلام المزمنة:** إستراتيجيات شاملة لزيادة القدرة الحركية وتقليل الانزعاج.\n\n*يمكنك تصفح الخدمات المتاحة بالتفصيل في قسم الخدمات لدينا.*"
    }
  },
  {
    id: "contact",
    keywords: ["contact", "email", "phone", "call", "location", "address", "map", "reach", "mobile"],
    arKeywords: ["اتصال", "تواصل", "هاتف", "رقم", "موقع", "عنوان", "خريطة", "ايميل", "بريد"],
    answers: {
      en: "You can reach PhysioCare through the following channels:\n- **Phone:** +962 7 9123 4567\n- **Email:** care@physiocare.com\n- **Address:** 120 Medical Boulevard, Suite 300, Amman, Jordan\n\n*Our active Google Maps location pin and physical directions can be found in our app footer.*",
      ar: "يمكنك التواصل مع فيزيوكير عبر إحدى القنوات التالية:\n- **الهاتف:** +962 7 9123 4567\n- **البريد الإلكتروني:** care@physiocare.com\n- **العنوان:** 120 البوليفارد الطبي، جناح 300، عمان، الأردن\n\n*رابط موقعنا على خرائط جوجل والتفاصيل الكاملة متوفرة في أسفل الصفحة.*"
    }
  },
  {
    id: "shoulder_pain",
    keywords: ["shoulder", "rotator", "cuff", "frozen", "impingement", "clavicle"],
    arKeywords: ["الكتف", "كتف", "تجمد الكتف", "الكفة المدورة", "لوح الكتف"],
    answers: {
      en: "Shoulder pain is commonly caused by rotator cuff strain, frozen shoulder, or impingement syndrome.\n\n**Self-Care Strategies:**\n1. **Postural Alignment:** Ensure your shoulder blades are pulled gently back and down, rather than slouched forward.\n2. **Painless Range:** Do not force movement through pinching pain.\n3. **Gentle Pendulum Exercises:** Lean forward on a table, let your painful arm hang down, and gently swing it in small circles.\n\n*Avoid overhead lifting until evaluated.*",
      ar: "تحدث آلام الكتف عادة بسبب إجهاد الكفة المدورة، أو حالة الكتف المتجمدة (Frozen Shoulder)، أو ضيق الأوتار.\n\n**نصائح للعناية بالكتف:**\n1. **تحسين وضعية الجلوس:** تأكد من سحب لوحي الكتفين للخلف والأسفل قليلاً وتجنب انحنائهما.\n2. **تجنب الألم الحاد:** لا تجبر مفصل الكتف على التحرك عند إحساسك بوخز مؤلم.\n3. **تمارين البندول اللطيفة:** انحنِ للأمام على طاولة، ودع ذراعك المصابة تتدلى، ثم حركها بلطف في دوائر صغيرة.\n\n*تجنب رفع الأحمال الثقيلة فوق مستوى الرأس حتى يتم فحصك.*"
    }
  },
  {
    id: "first_consultation",
    keywords: ["first", "session", "assessment", "consultation", "what to expect", "expect", "initial"],
    arKeywords: ["الجلسة الأولى", "اول جلسة", "أول جلسة", "جلسه اولى", "فحص", "تقييم", "استشارة"],
    answers: {
      en: "During your first session at PhysioCare:\n1. **Subjective Review:** The therapist will discuss your medical history, goals, and pain mechanics.\n2. **Objective Assessment:** We measure your range of motion, muscle strength, and postural alignment.\n3. **Treatment Plan:** We develop a localized plan and start your first hands-on therapy session.\n\n*Please wear loose, comfortable clothing that allows easy access to the injured area.*",
      ar: "خلال جلستك الأولى في فيزيوكير:\n1. **مراجعة التاريخ الطبي:** سيناقش الأخصائي حالتك وتاريخك المرضي وأهدافك والأنشطة المؤثرة على الألم.\n2. **الفحص السريري:** نقيس مدى حركتك، وقوة عضلاتك، وتوازن وضعية جسمك.\n3. **خطة العلاج:** نضع خطة علاجية مخصصة ونبدأ بأول علاج يدوي أو تمرين تأهيلي.\n\n*يرجى ارتداء ملابس مريحة وفضفاضة تتيح الوصول بسهولة إلى المنطقة المصابة.*"
    }
  },
  {
    id: "needling",
    keywords: ["needling", "acupuncture", "dry needle", "trigger point", "needle"],
    arKeywords: ["الوخز بالابر", "الابر الجافة", "الإبر الجافة", "ابر", "إبرة", "نقاط الزناد"],
    answers: {
      en: "Dry needling involves inserting very thin sterile needles into tight muscle 'trigger points' to relieve pain, boost blood flow, and release muscle spasms.\n\n- It is highly effective for chronic tension, lower back pain, and sports injuries.\n- Unlike acupuncture, dry needling is based on modern Western anatomical principles and neuropathology standard procedures.",
      ar: "يتضمن الوخز بالإبر الجافة إدخال إبر رفيعة ومعقمة للغاية في نقاط الزناد العضلية المشدودة من أجل تخفيف الألم، وتنشيط الدورة الدموية، وتقليل تشنج العضلات.\n\n- هو أسلوب فعال للغاية لحالات الشد العضلي المزمن، وآلام أسفل الظهر، والإصابات الرياضية.\n- على عكس الإبر الصينية التقليدية، يعتمد الوخز بالإبر الجافة على العلوم الطبية الحديثة وتشريح الجهاز العصبي."
    }
  },
  {
    id: "arthritis",
    keywords: ["arthritis", "joint", "osteoarthritis", "joint pain", "swelling", "rheumatoid"],
    arKeywords: ["المفاصل", "التهاب المفاصل", "خشونة", "احتكاك", "رومايتود", "تورم المفاصل"],
    answers: {
      en: "Physical therapy is highly valuable for osteoarthritis, rheumatoid arthritis, and joint pain.\n\n**Our Goals:**\n1. Enhance joint flexibility and ease morning stiffness.\n2. Strengthen surrounding muscle groups to reduce the direct load on joints.\n3. Provide biomechanical adjustments and heat/cold recommendations.\n\n*Low-impact activities like swimming and stationary cycling are highly protective for arthritic joints.*",
      ar: "العلاج الطبيعي مهم جداً لحالات خشونة المفاصل، والتهاب المفاصل الروماتويدي، والآلام العامة للمفاصل.\n\n**أهدافنا العلاجية:**\n1. زيادة مرونة المفاصل وتخفيف التيبس الصباحي.\n2. تقوية العضلات المحيطة لتقليل الحمل والضغط المباشر على سطح المفصل.\n3. تقديم إرشادات ميكانيكية حيوية وكمادات دافئة/باردة حسب الحالة.\n4. ننصح بالتمارين منخفضة التأثير مثل السباحة وركوب الدراجات الثابتة لحماية مفاصلك."
    }
  },
  {
    id: "dry_needling_pain",
    keywords: ["does dry needling hurt", "needle pain", "painful", "hurt"],
    arKeywords: ["هل الوخز مؤلم", "الم الابر", "ابر مؤلمة", "يوجع"],
    answers: {
      en: "Most patients feel only a slight prick when the sterile needle is inserted.\n\n- When the needle hits a deep muscle spasm (trigger point), you may experience a brief, dull ache or a 'twitch response'.\n- Any discomfort usually resolves within a few seconds, leaving the muscle significantly relaxed.",
      ar: "يشعر معظم المرضى بوخزة خفيفة للغاية عند إدخال الإبرة المعقمة.\n\n- عندما تلامس الإبرة نقطة تشنج عميقة في العضلة، قد تشعر بنبض عضلي مفاجئ أو ضغط بسيط لبضع ثوانٍ.\n- هذا الانزعاج يختفي سريعاً وتستقر العضلة في حالة ارتخاء ملحوظة بعد الجلسة مباشرة."
    }
  },
  {
    id: "ankle_sprain",
    keywords: ["ankle", "sprain", "twist", "twisted ankle", "foot", "swollen ankle"],
    arKeywords: ["الكاحل", "كاحل", "التواء الكاحل", "القدم", "التواء قدمي"],
    answers: {
      en: "Ankle sprains represent a stretch or tear in the lateral ligaments, usually from a rolling event.\n\n**Immediate Protocol:**\n- Apply ICE immediately to limit swelling.\n- Elevate your leg above heart level.\n- Avoid trying to walk on it if there is immediate bruising or immense pain.\n\n*Therapy focuses on progressive range-of-motion, strength stability, and balance retraining with a balance board.*",
      ar: "التواء الكاحل هو تمدد أو تمزق في الأربطة الجانبية للمفصل، ويحدث غالباً نتيجة لالتواء الساق للداخل.\n\n**الإجراء الفوري السليم:**\n- ضع الثلج فوراً للحد من التورم وانتشار الالتهاب.\n- ارفع قدمك لتكون أعلى من مستوى قلبك عند الاستلقاء.\n- تجنب محاولة المشي عليها فوراً إذا لاحظت وجود كدمات زرقاء فورية أو شعرت بألم شديد.\n\n*يركز العلاج الطبيعي لاحقاً على استعادة المدى الحركي، وتقوية عضلات الكاحل، وتطوير توازن الجسم لمنع التواء الكاحل مستقبلاً.*"
    }
  },
  {
    id: "carpal_tunnel",
    keywords: ["carpal", "wrist", "hands", "tingling", "tunnel", "numbness", "typing"],
    arKeywords: ["الرسغ", "اليد", "نفق رسغي", "النفق الرسغي", "تنميل اليد", "الكف"],
    answers: {
      en: "Carpal Tunnel Syndrome involves compression of the median nerve at the wrist.\n\n**Key Advice:**\n1. **Ergonomics:** Use a neutral wrist keyboard, and utilize an ergonomic mouse pad.\n2. **Stretches:** Gently perform hand and finger flexor/extensor stretches frequently throughout the day.\n3. **Night Splints:** Wearing a firm wrist brace at night stabilizes the area and avoids aggravating bends.\n\n*Avoid keeping your wrists bent for extended typing sessions.*",
      ar: "تنتج متلازمة النفق الرسغي عن ضغط العصب الأوسط في منطقة المعصم.\n\n**نصائح عملية:**\n1. **بيئة العمل:** استخدم لوحة مفاتيح مريحة لمعصمك، واستعن بماوس باد يدعم راحة يدك.\n2. **تمارين الإطالة:** قم بإجراء تمارين إطالة لطيفة لثني وبسط الأصابع والرسغ بشكل متكرر خلال اليوم.\n3. **مشد المعصم الليلي:** ارتدِ جبيرة معصم صلبة ليلاً للحفاظ على استقامة الرسغ وتخفيف الضغط على العصب.\n\n*تجنب ثني معصمك لفترات طويلة أثناء استخدام الحاسوب.*"
    }
  },
  {
    id: "tennis_elbow",
    keywords: ["elbow", "tennis elbow", "golfer", "tendonitis", "epicondylitis"],
    arKeywords: ["الكوع", "مرفق", "مرفق التنس", "ألم الكوع", "أوتار"],
    answers: {
      en: "Tennis Elbow (Lateral Epicondylitis) is an inflammation of the tendons on the outer elbow, usually caused by repetitive wrist extension.\n\n**Therapy Measures:**\n1. **Unload:** Temporarily reduce repetitive lifting, squeezing, or twisting movements.\n2. **Brace:** Use a counter-force forearm strap to reduce load transferring to the tendon.\n3. **Eccentric Exercises:** Gently lower a light dumbbell over your knee to build endurance in the forearm extensors.\n\n*Apply ice to the outer elbow after physical activities to ease inflammation.*",
      ar: "مرفق التنس (Lateral Epicondylitis) هو التهاب في الأوتار المحيطة بالجزء الخارجي للمرفق، وغالباً ما ينتج عن تحريك الرسغ للأعلى والأسفل بحركات متكررة.\n\n**خطوات تأهيلية:**\n1. **تخفيف الضغط:** قلل مؤقتاً من حركات الإمساك أو الالتفاف أو الرفع المتكررة للرسغ.\n2. **حزام الكوع:** استخدم دعامة حزام المرفق لتوزيع القوة وتقليل الشد على الوتر الملتهب.\n3. **تمارين الإطالة والتقوية اللامركزية:** استخدم أثقالاً خفيفة للغاية وأدّ حركات خفض تدريجية للمعصم لبناء قدرة التحمل العضلي.\n\n*ضع الثلج على الجزء الخارجي للكوع بعد أي أنشطة يومية لتقليل الالتهاب.*"
    }
  },
  {
    id: "home_programs",
    keywords: ["home", "routine", "program", "guide", "plan", "myself", "pdf", "sheet"],
    arKeywords: ["منزلي", "تمارين منزلية", "برنامج منزلي", "خطة منزلية", "بيت"],
    answers: {
      en: "A home exercise program is an essential part of your recovery loop.\n\n- Following your clinic evaluation, your therapist will design and print a structured list of movements for you.\n- We provide dynamic guides detailing set configurations, hold times, and target frequencies.\n- Please perform exercises only as directed by your clinician to avoid secondary strain.",
      ar: "يعد برنامج التمارين المنزلية ركيزة أساسية وعموداً فقرياً لرحلة التعافي الكاملة الخاصة بك.\n\n- بعد التقييم في العيادة، سيقوم الأخصائي بتصميم وطباعة قائمة منظمة ومصورة من التمارين لك.\n- نوضح بالتفصيل عدد التكرارات، ومدة الإطالة، ومعدل التكرار الأسبوعي المطلوبة.\n- يرجى القيام بالتمارين كما تم توجيهك تماماً لتجنب أي إجهادات عضلية إضافية."
    }
  },
  {
    id: "pediatrics",
    keywords: ["pediatric", "child", "baby", "kid", "scoliosis", "posture child"],
    arKeywords: ["اطفال", "أطفال", "علاج أطفال", "طفل", "رضيع", "جنف", "انحناء العمود الفقري"],
    answers: {
      en: "PhysioCare offers gentle, pediatric physical therapy services for children.\n\n**Conditions Supported:**\n- Developmental and motor milestone delays\n- Postural imbalances or early pediatric scoliosis screening\n- Rehabilitation following developmental joint conditions\n\n*Our pediatric sessions are interactive and designed to keep children engaged and comfortable.*",
      ar: "توفر فيزيوكير خدمات علاج طبيعي لطيفة ومخصصة للأطفال وحديثي الولادة.\n\n**الحالات التي نساعد فيها:**\n- تأخر النمو والمهارات الحركية الأساسية لدى الأطفال.\n- اختلال توازن وضعية الجسم أو الكشف المبكر عن انحناء العمود الفقري (الجنف).\n- برامج تأهيل وتنشيط المفاصل.\n\n*جلسات الأطفال لدينا تفاعلية ومصممة لتكون ممتعة ومحفزة للأطفال دون تعريضهم لضغوط نفسية.*"
    }
  },
  {
    id: "insurance",
    keywords: ["insurance", "cover", "pay", "cost", "card", "billing", "reimbursement"],
    arKeywords: ["تأمين", "تامين", "تغطية تأمينية", "شركات التأمين", "دفع", "سعر", "أسعار"],
    answers: {
      en: "PhysioCare partners with major medical insurance providers.\n\n- To verify your specific plan coverage, please bring your insurance card on your first visit.\n- We also offer competitive, transparent self-pay pricing and session packages for those without direct corporate coverage.\n- Contact our front desk directly to confirm if your specific policy is active with us.",
      ar: "تتعامل فيزيوكير مع مجموعة واسعة من كبرى شركات التأمين الطبي.\n\n- للتحقق من نسبة التغطية الخاصة ببطاقتك، يرجى إحضار بطاقة التأمين الطبي في زيارتك الأولى للعيادة.\n- كما نوفر عروضاً وأسعاراً تنافسية وشفافة للجلسات الفردية أو الباقات التأهيلية المتكاملة لمن لا تتوفر لديهم بطاقة تأمين.\n- تواصل مع مكتب الاستقبال لدينا مباشرةً لتأكيد شبكة التأمين الخاصة بك."
    }
  },
  {
    id: "cancel_policy",
    keywords: ["cancel", "reschedule", "policy", "late", "fee", "change appointment"],
    arKeywords: ["الغاء", "إلغاء", "تأجيل", "تغيير الموعد", "سياسة الالغاء", "رسوم"],
    answers: {
      en: "We understand that plans can change. To help us offer slots to patients on our waiting list:\n- We kindly ask for at least **24 hours notice** for cancellations or rescheduling.\n- Late cancellations or missed visits without notice may be subject to a nominal rescheduling fee.\n\n*You can request updates by calling us at +962 7 9123 4567.*",
      ar: "نحن نتفهم تماماً أن الخطط والمواعيد قد تتغير بشكل مفاجئ. لمساعدتنا في تقديم الفترات المتاحة لمرضى آخرين:\n- نرجو بلطف إخطارنا قبل **24 ساعة على الأكثر** في حال رغبتك في تعديل أو إلغاء الموعد.\n- الإلغاء المتأخر جداً أو التغيب عن الزيارة دون إخطار مسبق قد تترتب عليه رسوم رمزية.\n\n*يمكنك ضبط موعدك عبر الاتصال الهاتفي بنا على: +962 7 9123 4567.*"
    }
  },
  {
    id: "qualifications",
    keywords: ["qualification", "license", "qualified", "degree", "doctor", "therapist", "physiotherapist"],
    arKeywords: ["مؤهل", "مرخص", "شهادة", "أخصائيين", "دكتور", "خبرة", "معالجين"],
    answers: {
      en: "Every practitioner at PhysioCare is highly qualified:\n- Fully licensed by the Ministry of Health.\n- Holds academic degrees in Physical Therapy and Kinesiology.\n- Regularly certified in advanced practices, including manual spinal adjustments and sports athletic rehabilitation.\n\n*Our therapists combine academic knowledge with genuine compassion.*",
      ar: "جميع الممارسين وأخصائيي العلاج الطبيعي في فيزيوكير مؤهلون تأهيلاً عالياً:\n- مرخصون بالكامل ومعتمدون من وزارة الصحة.\n- يحملون درجات جامعية أكاديمية في العلاج الطبيعي والميكانيكا الحيوية والتشريح الرياضي.\n- حاصلون على دورات متقدمة في تقنيات العلاج اليدوي وإصابات الملاعب والظهر.\n\n*يجمع معالجونا بين كفاءة المعرفة والتعاطف التام مع آلام المرضى.*"
    }
  },
  {
    id: "definition",
    keywords: ["what is", "physiotherapy", "physical therapy", "define", "definition"],
    arKeywords: ["ما هو", "تعريف", "ماذا تعني", "علاج طبيعي", "العلاج الطبيعي", "مفهوم"],
    answers: {
      en: "Physical therapy (or physiotherapy) is a science-based healthcare profession aimed at restoring, maintaining, and maximizing a patient's movement, physical strength, and general mobility.\n\n- It uses localized joint manipulations, therapeutic exercises, biomechanics coaching, and modalities (heat, cold, ultrasound, electrical stimulation) to treat injuries without relying on surgery or continuous heavy reliance on medications.",
      ar: "العلاج الطبيعي (Physiotherapy) هو تخصص طبي وصحي علمي يهدف إلى استعادة الحركة والقدرة البدنية والحفاظ عليها وتطويرها.\n\n- يركز على تفعيل العلاجات اليدوية، والتمارين الحركية التأهيلية، وتحسين بيئة الحركة اليومية، واستخدام الأجهزة الداعمة (الكهربائية والباردة/الدافئة والموجات فوق الصوتية) لعلاج الإصابات دون جراحة أو اعتماد مستمر على الأدوية المسكنة."
    }
  },
  {
    id: "posture",
    keywords: ["posture", "slouching", "sit", "sitting", "desk", "spine posture", "ergonomic"],
    arKeywords: ["وضعية الجسم", "الجلوس", "انحناء", "بيئة العمل", "كرسي", "الوقوف", "العمود الفقري"],
    answers: {
      en: "Good spinal alignment is critical to preventing chronic back and neck strains.\n\n**Ergonomic Checklist:**\n1. **90-Degree Rule:** Keep your hips, knees, and ankles bent at a 90-degree angle while sitting.\n2. **Feet flat:** Your feet must rest flat on the floor or on a footstool.\n3. **Back support:** Utilize a lumbar support cushion to maintain the natural curve of your spine.\n4. **Screen Height:** Keep your screen at eye-level to prevent forward neck lean.",
      ar: "الحفاظ على استقامة العمود الفقري أثناء الجلوس والوقوف أمر بالغ الأهمية لتجنب تشنج الرقبة والظهر المزمن.\n\n**قواعد الجلوس السليمة أمام المكتب:**\n1. **قاعدة الـ 90 درجة:** حافظ على استواء معصميك ومرفقيك ومفصل الحوض والركب بزوايا 90 درجة مع الأرض.\n2. **القدمان مسطحتان:** ضع قدميك بالكامل على الأرض أو على حامل مخصص.\n3. **دعم أسفل الظهر:** ضع وسادة دعم صغيرة خلف أسفل ظهرك للحفاظ على الانحناء الطبيعي للعمود الفقري.\n4. **شاشة الكمبيوتر:** تأكد من أن الجزء العلوي من شاشتك يقع بمستوى عينيك مباشرةً لتجنب إمالة العنق للأمام."
    }
  },
  {
    id: "massage",
    keywords: ["massage", "rubbing", "spa", "swedish massage", "relaxation"],
    arKeywords: ["مساج", "تدليك", "مساج سويدي", "استرخاء", "مساج استرخائي"],
    answers: {
      en: "While we employ hands-on mobilization and medical tissue massage at PhysioCare:\n- Our services are focused on clinical therapeutic rehabilitation rather than generic relaxation/spa massages.\n- We target muscle trigger points, joint restriction ranges, and localized swelling areas to restore healthy, pain-free patterns.",
      ar: "على الرغم من أننا نستخدم تقنيات التدليك الطبي وتحريك الأنسجة الرخوة في فيزيوكير:\n- خدماتنا تركز بشكل مباشر على التعافي الطبي والميكانيكي والتأهيلي السريري، وليست كالمساج الاسترخائي (السبا).\n- نحن نستهدف الكتل العضلية المشدودة ونقاط الألم وتيبس المفاصل من أجل علاج دقيق يعيدك لممارسة حياتك دون ألم."
    }
  },
  {
    id: "geriatrics",
    keywords: ["elderly", "senior", "geriatric", "grandpa", "balance", "fall risk", "old age"],
    arKeywords: ["كبار السن", "مسنين", "عجوز", "مسن", "توازن كبار السن", "السقوط", "كبير سن"],
    answers: {
      en: "Our Geriatric Rehabilitation program is designed to keep seniors active, safe, and independent.\n\n**Key Areas Targeted:**\n- **Balance retraining:** Reduce the risk of domestic falls.\n- **Arthritis management:** Relieve stiffness in knees and hips.\n- **Osteoporosis Exercises:** Perform safe bone-loading activities.\n\n*Our sessions are slow, highly supervised, and tailored specifically to joint tolerance in older age.*",
      ar: "برنامج تأهيل كبار السن لدينا مصمم لمساعدة كبار السن على البقاء نشطين وبأمان واستقلالية تامة.\n\n**أهم أهدافنا العلاجية لمرحلة كبار السن:**\n- **تحسين التوازن الحركي:** تقليل مخاطر السقوط والتعثر المنزلي.\n- **خشونة والتهابات المفاصل:** تليين ركبة ومفاصل الفوض لتخفيف التيبس.\n- **تمارين هشاشة العظام:** برامج تدريب آمنة لتحفيز كثافة العظام.\n\n*جلساتنا مخصصة وهادئة ومراقبة بدقة متناهية تحت رعاية كاملة لقدرة تحمل مفاصل كبار السن.*"
    }
  },
  {
    id: "surgery_rehab",
    keywords: ["surgery", "post-op", "replacement", "operation", "fracture", "stitch", "screws", "acl surgery"],
    arKeywords: ["عملية", "جراحة", "بعد العملية", "عمليه", "كسر", "تبديل مفصل", "مسامير", "صفائح"],
    answers: {
      en: "Post-surgical physical therapy is crucial to prevent scar tissue build-up, restore motion, and rebuild muscle strength.\n\n- We design customized programs following knee replacements, shoulder surgeries, fracture repairs, or ligament reconstructions (e.g., ACL).\n- We collaborate directly with your orthopedic surgeon's guidelines to ensure safe progression.",
      ar: "العلاج الطبيعي ومتابعة التأهيل بعد الجراحة خطوة بالغة الأهمية لتجنب تليف الأنسجة، واستعادة مرونة المفصل، واسترجاع قوة عضلاتك الطبيعية.\n\n- نقوم بوضع برامج مخصصة بعد عمليات تبديل الركبة والورك، جراحات الكتف، إصلاح وتثبيت الكسور بالمسامير والشرائح، وترميم الأربطة (مثل ACL).\n- نلتزم بالتعليمات الطبية لجراح العظام المتابع لك مسبقاً لمواصلة تقدمك بأمان تام وبدون مخاطر."
    }
  },
  {
    id: "flat_feet",
    keywords: ["flat foot", "flat feet", "foot pain", "arch", "arch of foot"],
    arKeywords: ["فلات فوت", "قوس القدم", "أقدام مسطحة", "الم القدم", "فلاتفوت"],
    answers: {
      en: "Flat feet occur when the arches of the foot collapse, causing increased strain on ankles, knees, and lower back.\n\n**Our Support approach:**\n1. Strengthening foot arches through towel curls and calf raises.\n2. Recommending and designing custom medical insoles or orthotic pads to realign your walking gait.\n3. Improving hip stability and ankle mobility to prevent improper rotation.",
      ar: "تحدث حالة الأقدام المسطحة (فلات فوت) عند انخفاض القوس الداخلي الطبيعي للقدم، مما يزيد الحمل والضغط على الكاحل، الركب، والظهر.\n\n**طرق الدعم المتوفرة لدينا:**\n1. تقوية عضلات وأوتار قوس القدم عبر تمارين معينة (مثل تمرين جمع منشفة بأصابع القدم) وتمارين الكاحل.\n2. التوصية بالمقاسات المناسبة للفرشات الطبية المخصصة لتناسب مشيتك وتبطين القدم.\n3. تحسين توازن الحوض والكاحل للوقاية من الالتواء وتخفيف آلام المفاصل العلوية."
    }
  },
  {
    id: "orthotics",
    keywords: ["brace", "orthotic", "support", "cane", "crutches", "shoe insole", "wheelchair", "pharmacy"],
    arKeywords: ["دعامة", "عكاز", "مشد", "فرشة طبية", "عكازات", "صيدلية", "ادوات مساعدة"],
    answers: {
      en: "We offer customized orthopedic supports and braces directly in our physical therapy store category.\n\n- Braces stabilize damaged ligament structures during the early phases of activity.\n- Insoles correct biomechanical walking patterns.\n- Talk with your therapist today to determine which orthotic device matches your injury specifications.",
      ar: "نوفر دعامات وأربطة طبية خاصة وداعمة مخصصة لحالات المفاصل عبر قسم الصيدلية في العيادة والموقع الإلكتروني.\n\n- تساعد الدعامة في دعم ووقاية أربطة الركبة أو الكاحل خلال مراحل ممارسة الرياضة الحركية المبكرة.\n- تساهم الفرشات في توجيه خطواتك ميكانيكياً.\n- تحدث مع معالجك اليوم لتشخيص الدعامة أو المشد الأنسب لبنية جسمك وإصابتك."
    }
  },
  {
    id: "heat_vs_cold",
    keywords: ["heat", "cold", "ice", "heating pad", "hot shower", "inflammation", "swollen", "spasm"],
    arKeywords: ["حار", "بارد", "كمادات", "ثلج", "ماء دافئ", "التهاب", "تشنج"],
    answers: {
      en: "Choosing between heat and cold depends on the phase of the condition:\n- **Ice / Cold packs:** Use during the first **48-72 hours** of an acute, swollen, or inflamed injury to compress blood vessels and reduce pain and swelling.\n- **Heat / Warm packs:** Use for **chronic stiffness, muscle aches, or tight spasms** to boost blood circulation and relax stiff joint fabrics.\n\n*Apply for 15-20 minutes maximum at any single turn.*",
      ar: "الاختيار بين الكمادات الدافئة والباردة يعتمد بالدرجة الأولى على طبيعة وتوقيت الإصابة:\n- **الثلج والكمادات الباردة:** تُستخدم أول **48-72 ساعة** من حدوث أي إصابة حادة أو التواء متورم لتقليص الأوعية وتخفيف التورم الحاد والحد من الالتهابات.\n- **الكمادات الدافئة والحارة:** تُستخدم لحالات **التيبس المزمن أو آلام وتشنجات العضلات والظهر** لزيادة تدفق الدورة الدموية ومساعدة المفاصل على الارتخاء والتحرك بمرونة.\n\n*ضع الكمادة لمدة 15-20 دقيقة كحد أقصى للمرة الواحدة وبشكل آمن.*"
    }
  }
];

// ─── الدالة الرئيسية للرد ───────────────────────────────────────────────────

export function getReply(userMessage: string, lang: string = 'ar'): string {
  const msg = userMessage.toLowerCase().trim();

  for (const rule of chatbotRules) {
    const allKeywords = lang === 'ar' ? rule.arKeywords : rule.keywords;
    const matched = allKeywords.some(kw => msg.includes(kw.toLowerCase()));
    if (matched) {
      return lang === 'ar' ? rule.answers.ar : rule.answers.en;
    }
  }

  // fallback: جرب الكيوردز الإنجليزية لو ما لقى بالعربية
  for (const rule of chatbotRules) {
    const matched = rule.keywords.some(kw => msg.includes(kw.toLowerCase()));
    if (matched) {
      return lang === 'ar' ? rule.answers.ar : rule.answers.en;
    }
  }

  return lang === 'ar'
    ? 'عذراً، لم أفهم سؤالك. هل يمكنك إعادة الصياغة؟ أو تواصل معنا مباشرةً على +962 7 9123 4567 🙏'
    : "Sorry, I didn't quite understand. Could you rephrase? Or contact us directly at +962 7 9123 4567 🙏";
}
