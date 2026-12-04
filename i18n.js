/*
 * IndiaMD page translator — English (default), Russian, Uzbek.
 * Walks the page's text nodes and swaps English text for the selected language.
 * Keys are the English text with whitespace collapsed; anything not listed stays as-is.
 */
(function () {
    const T = {
        // Header / navigation
        "Services": ["Услуги", "Xizmatlar"],
        "Robotic TKR": ["Роботизированная замена колена", "Robotik tizza protezlash"],
        "Robotic Total Knee Replacement": ["Роботизированное эндопротезирование коленного сустава", "Tizza bo‘g‘imini robotik to‘liq protezlash"],
        "Liver Transplant": ["Трансплантация печени", "Jigar transplantatsiyasi"],
        "Living & Deceased Donor Transplant": ["От живого и посмертного донора", "Tirik va marhum donordan transplantatsiya"],
        "Kidney Transplant": ["Трансплантация почки", "Buyrak transplantatsiyasi"],
        "Living Donor Kidney Transplant": ["Пересадка почки от живого донора", "Tirik donordan buyrak transplantatsiyasi"],
        "Robotic Prostate": ["Роботизированная хирургия простаты", "Prostata robotik jarrohligi"],
        "Robotic Prostate Surgery": ["Роботизированная операция на простате", "Prostatada robotik operatsiya"],
        "Hospitals": ["Больницы", "Shifoxonalar"],
        "Treatments & Specialties": ["Лечение и специализации", "Davolash va mutaxassisliklar"],
        "Patient Stories": ["Истории пациентов", "Bemorlar hikoyalari"],
        "How It Works": ["Как это работает", "Bu qanday ishlaydi"],
        "Get Free Medical Opinion": ["Бесплатное медицинское заключение", "Bepul tibbiy xulosa olish"],
        "Free Opinion": ["Консультация", "Bepul xulosa"],

        // Hero
        "Your Journey to Better Health Starts in India": ["Ваш путь к здоровью начинается в Индии", "Sog‘lom hayot sari yo‘lingiz Hindistondan boshlanadi"],
        "Access leading hospitals, experienced doctors, advanced treatments, and personalised medical care across India — all coordinated through IndiaMD.": [
            "Ведущие больницы, опытные врачи, передовые методы лечения и индивидуальная медицинская помощь по всей Индии — всё это при координации IndiaMD.",
            "Hindiston bo‘ylab yetakchi shifoxonalar, tajribali shifokorlar, zamonaviy davolash usullari va shaxsiy tibbiy yordam — barchasi IndiaMD orqali muvofiqlashtiriladi."
        ],
        "Your Journey to Better Healthcare Starts with IndiaMD": ["Ваш путь к качественной медицине начинается с IndiaMD", "Sifatli tibbiy yordam sari yo‘lingiz IndiaMD bilan boshlanadi"],

        // Form
        "Get Free Doctor Opinion & Cost Estimate": ["Бесплатное заключение врача и расчёт стоимости", "Shifokorning bepul xulosasi va narx hisob-kitobi"],
        "Full Name": ["Полное имя", "To‘liq ism"],
        "Country": ["Страна", "Davlat"],
        "Kenya": ["Кения", "Keniya"],
        "Iraq": ["Ирак", "Iroq"],
        "Nigeria": ["Нигерия", "Nigeriya"],
        "Oman": ["Оман", "Ummon"],
        "Uzbekistan": ["Узбекистан", "O‘zbekiston"],
        "Tanzania": ["Танзания", "Tanzaniya"],
        "Email Address": ["Электронная почта", "Elektron pochta"],
        "WhatsApp / Phone": ["WhatsApp / Телефон", "WhatsApp / Telefon"],
        "Department": ["Отделение", "Bo‘lim"],
        "Oncology": ["Онкология", "Onkologiya"],
        "Orthopedics": ["Ортопедия", "Ortopediya"],
        "Neurology and Neurosurgery": ["Неврология и нейрохирургия", "Nevrologiya va neyroxirurgiya"],
        "Transplant Surgery": ["Трансплантология", "Transplantatsiya jarrohligi"],
        "Cardiology and Cardiac Surgery": ["Кардиология и кардиохирургия", "Kardiologiya va yurak jarrohligi"],
        "Spine Surgery": ["Хирургия позвоночника", "Umurtqa pog‘onasi jarrohligi"],
        "ENT Surgery": ["ЛОР-хирургия", "LOR jarrohligi"],
        "Gynecology": ["Гинекология", "Ginekologiya"],
        "General Surgery": ["Общая хирургия", "Umumiy jarrohlik"],
        "Cosmetic and Plastic Surgery": ["Косметическая и пластическая хирургия", "Kosmetik va plastik jarrohlik"],
        "Nephrology": ["Нефрология", "Nefrologiya"],
        "Gastroenterology": ["Гастроэнтерология", "Gastroenterologiya"],
        "Submit": ["Отправить", "Yuborish"],
        "Upload Medical Report": ["Загрузить медицинский документ", "Tibbiy hujjatni yuklash"],
        "Optional": ["Необязательно", "Ixtiyoriy"],
        "Choose a file or drag it here": ["Выберите файл или перетащите его сюда", "Faylni tanlang yoki shu yerga torting"],
        "PDF, JPG, PNG, DOC — max 5 MB": ["PDF, JPG, PNG, DOC — до 5 МБ", "PDF, JPG, PNG, DOC — 5 MB gacha"],
        "File is too large. Maximum size is 5 MB.": ["Файл слишком большой. Максимальный размер — 5 МБ.", "Fayl juda katta. Maksimal hajm — 5 MB."],
        "Your request has been received. Our International Patient Coordinator will review your case and get back to you shortly.": [
            "Ваш запрос получен. Наш координатор по работе с иностранными пациентами рассмотрит ваш случай и скоро свяжется с вами.",
            "So‘rovingiz qabul qilindi. Xalqaro bemorlar bo‘yicha koordinatorimiz holatingizni ko‘rib chiqadi va tez orada siz bilan bog‘lanadi."
        ],
        "We could not send your request. Please try again or contact us on WhatsApp.": [
            "Не удалось отправить запрос. Пожалуйста, попробуйте ещё раз или свяжитесь с нами в WhatsApp.",
            "So‘rovingizni yuborib bo‘lmadi. Iltimos, qayta urinib ko‘ring yoki WhatsApp orqali biz bilan bog‘laning."
        ],
        "100% Confidential": ["100% конфиденциально", "100% maxfiy"],
        "• No Obligation": ["• Без обязательств", "• Hech qanday majburiyatsiz"],
        "• Response < 4 Hours": ["• Ответ < 4 часов", "• Javob < 4 soat"],
        "e.g. Emmanuel Kibuthu": ["напр. Emmanuel Kibuthu", "masalan, Emmanuel Kibuthu"],
        "Enter phone number": ["Введите номер телефона", "Telefon raqamini kiriting"],
        "Enter a valid phone number": ["Введите корректный номер телефона", "To‘g‘ri telefon raqamini kiriting"],

        // Metrics
        "Certified Doctors": ["Сертифицированных врачей", "Sertifikatlangan shifokorlar"],
        "Happy Patients": ["Довольных пациентов", "Mamnun bemorlar"],
        "Patient Reviews": ["Отзывов пациентов", "Bemorlar sharhlari"],
        "Top Hospitals": ["Лучших больниц", "Yetakchi shifoxonalar"],

        // How we help
        "How We Help You": ["Как мы помогаем", "Biz qanday yordam beramiz"],
        "Your Treatment Journey, Simplified": ["Ваш путь к лечению — просто и удобно", "Davolanish yo‘lingiz — oson va qulay"],
        "Personalized support for international patients seeking trusted doctors, transparent costs, and seamless medical care in India.": [
            "Индивидуальная поддержка иностранных пациентов, которые ищут надёжных врачей, прозрачные цены и комфортное лечение в Индии.",
            "Hindistonda ishonchli shifokorlar, shaffof narxlar va qulay tibbiy yordam izlayotgan xorijiy bemorlar uchun shaxsiy ko‘mak."
        ],
        "Find Right Doctor": ["Подбор врача", "To‘g‘ri shifokorni toping"],
        "Connect with experienced specialists based on your condition, treatment needs, and medical history": [
            "Свяжитесь с опытными специалистами с учётом вашего состояния, потребностей в лечении и истории болезни",
            "Holatingiz, davolanish ehtiyojlaringiz va tibbiy tarixingizga mos tajribali mutaxassislar bilan bog‘laning"
        ],
        "Find a Specialist": ["Найти специалиста", "Mutaxassis topish"],
        "Get Treatment Estimates": ["Расчёт стоимости лечения", "Davolanish narxini bilish"],
        "Receive transparent treatment estimates from leading hospitals with clear cost details": [
            "Получите прозрачный расчёт стоимости лечения от ведущих больниц с понятной детализацией цен",
            "Yetakchi shifoxonalardan aniq narx tafsilotlari bilan shaffof davolanish hisob-kitobini oling"
        ],
        "Get Cost Estimate": ["Узнать стоимость", "Narxni bilish"],
        "Visa & Medical Invitation": ["Виза и медицинское приглашение", "Viza va tibbiy taklifnoma"],
        "Get assistance with medical visa documentation and hospital invitation letters for your treatment journey.": [
            "Помощь в оформлении документов на медицинскую визу и получении приглашений от больниц для вашего лечения.",
            "Tibbiy viza hujjatlari va davolanishingiz uchun shifoxona taklifnomalarini rasmiylashtirishda yordam oling."
        ],
        "Get Visa Assistance": ["Помощь с визой", "Viza bo‘yicha yordam"],
        "Travel & Stay Support": ["Помощь с поездкой и проживанием", "Sayohat va turar joy bo‘yicha yordam"],
        "Assistance with airport transfers, accommodation, local SIM, and essential travel arrangements.": [
            "Трансфер из аэропорта, проживание, местная SIM-карта и организация поездки.",
            "Aeroport transferi, turar joy, mahalliy SIM-karta va zarur sayohat masalalarida yordam."
        ],
        "Plan Your Stay": ["Спланировать поездку", "Safaringizni rejalashtiring"],
        "Dedicated Case Specialist": ["Персональный координатор", "Shaxsiy koordinator"],
        "Get a dedicated medical coordinator to assist with appointments, records, communication, and your overall journey.": [
            "Персональный медицинский координатор поможет с записью на приёмы, документами, общением и на всём вашем пути.",
            "Qabulga yozilish, hujjatlar, muloqot va butun yo‘lingiz davomida yordam beradigan shaxsiy tibbiy koordinator oling."
        ],
        "Talk to a Specialist": ["Поговорить со специалистом", "Mutaxassis bilan gaplashish"],

        // Hospitals
        "Accredited Partner Hospital Network": ["Сеть аккредитованных больниц-партнёров", "Akkreditatsiyalangan hamkor shifoxonalar tarmog‘i"],
        "NABL- Accredited": ["Аккредитация NABL", "NABL akkreditatsiyasi"],
        "900+ Beds": ["900+ коек", "900+ o‘rin"],
        "Aakash Healthcare, Delhi": ["Aakash Healthcare, Дели", "Aakash Healthcare, Dehli"],
        "Advanced Orthopaedics & Joint Replacement": ["Передовая ортопедия и эндопротезирование суставов", "Zamonaviy ortopediya va bo‘g‘imlarni almashtirish"],
        "Comprehensive Multispeciality Healthcare Services": ["Комплексные многопрофильные медицинские услуги", "Kompleks ko‘p tarmoqli tibbiy xizmatlar"],
        "Advanced Critical Care Infrastructure": ["Современная инфраструктура интенсивной терапии", "Zamonaviy reanimatsiya infratuzilmasi"],
        "Complex Spine & Bone Care": ["Лечение сложных заболеваний позвоночника и костей", "Umurtqa va suyaklarning murakkab kasalliklarini davolash"],
        "Connect With us": ["Связаться с нами", "Biz bilan bog‘lanish"],
        "Connect With Us": ["Связаться с нами", "Biz bilan bog‘lanish"],
        "JCI & NABH-Accredited": ["Аккредитация JCI и NABH", "JCI va NABH akkreditatsiyasi"],
        "Artemis Hospital, Gurugram": ["Artemis Hospital, Гуруграм", "Artemis Hospital, Gurugram"],
        "12 Centres of Clinical Excellence": ["12 центров клинического превосходства", "12 ta klinik mukammallik markazi"],
        "Expertise Across 40 Medical Specialities": ["Опыт в 40 медицинских специальностях", "40 ta tibbiy yo‘nalish bo‘yicha tajriba"],
        "Advanced Robotic & Minimally Invasive Surgery": ["Роботизированная и малоинвазивная хирургия", "Robotlashtirilgan va kam invaziv jarrohlik"],
        "Comprehensive Cancer & Oncology Care": ["Комплексное лечение рака и онкология", "Saraton va onkologiya bo‘yicha kompleks yordam"],
        "Fortis Memorial Research Institute, Gurugram": ["Fortis Memorial Research Institute, Гуруграм", "Fortis Memorial Research Institute, Gurugram"],
        "Advanced Tertiary & Quaternary Care": ["Высокотехнологичная помощь третьего и четвёртого уровня", "Yuqori texnologiyali uchinchi va to‘rtinchi darajali tibbiy yordam"],
        "Complex Transplant & Oncology Care": ["Сложная трансплантология и онкология", "Murakkab transplantatsiya va onkologiya"],
        "Advanced Critical Care & Diagnostics": ["Современная интенсивная терапия и диагностика", "Zamonaviy reanimatsiya va diagnostika"],
        "Max Super Speciality Hospital, Delhi": ["Max Super Speciality Hospital, Дели", "Max Super Speciality Hospital, Dehli"],
        "32+ Specialities Under One Roof": ["32+ специальности под одной крышей", "Bir joyda 32+ mutaxassislik"],
        "Advanced Cancer & Oncology Care": ["Передовое лечение рака и онкология", "Zamonaviy saraton va onkologiya davolash"],
        "Comprehensive Cardiac & Vascular Care": ["Комплексная кардиология и сосудистая хирургия", "Yurak va qon tomirlari bo‘yicha kompleks yordam"],
        "Advanced Neurosciences & Stroke Care": ["Передовая неврология и лечение инсульта", "Zamonaviy nevrologiya va insultni davolash"],
        "Indraprastha Apollo Hospitals, Delhi": ["Indraprastha Apollo Hospitals, Дели", "Indraprastha Apollo Hospitals, Dehli"],
        "700+ Bed Multispeciality Hospital": ["Многопрофильная больница на 700+ коек", "700+ o‘rinli ko‘p tarmoqli shifoxona"],
        "Advanced Centres Of Clinical Excellence": ["Передовые центры клинического превосходства", "Zamonaviy klinik mukammallik markazlari"],
        "Comprehensive Organ Transplantation Services": ["Комплексные услуги по трансплантации органов", "Organ transplantatsiyasi bo‘yicha kompleks xizmatlar"],
        "Advanced Oncology & Cancer Care": ["Передовая онкология и лечение рака", "Zamonaviy onkologiya va saratonni davolash"],
        "NABH-Accredited": ["Аккредитация NABH", "NABH akkreditatsiyasi"],
        "Centre for Sight, Delhi": ["Centre for Sight, Дели", "Centre for Sight, Dehli"],
        "Comprehensive Eye Care Services": ["Комплексная офтальмологическая помощь", "Ko‘z kasalliklari bo‘yicha kompleks xizmatlar"],
        "Advanced Laser Vision Correction Procedures": ["Современная лазерная коррекция зрения", "Zamonaviy lazer bilan ko‘rishni tuzatish"],
        "Expert Cataract & Lens Care": ["Экспертное лечение катаракты и замена хрусталика", "Katarakta va ko‘z gavhari bo‘yicha malakali davolash"],
        "Comprehensive Retina & Vitreous Care": ["Комплексное лечение сетчатки и стекловидного тела", "To‘r parda va shishasimon tana bo‘yicha kompleks davolash"],

        // How it works
        "How Your Medical Journey Works": ["Как проходит ваш путь к лечению", "Tibbiy safaringiz qanday kechadi"],
        "From your first consultation to recovery back home, IndiaMD coordinates every step of your healthcare journey—connecting you with the right specialists, hospitals, travel support, and personalized care.": [
            "От первой консультации до восстановления дома — IndiaMD координирует каждый этап вашего лечения: подбирает нужных специалистов и больницы, помогает с поездкой и обеспечивает индивидуальный уход.",
            "Birinchi konsultatsiyadan to uyda tiklanishgacha — IndiaMD davolanish yo‘lingizning har bir bosqichini muvofiqlashtiradi: sizni kerakli mutaxassislar, shifoxonalar, sayohat bo‘yicha yordam va shaxsiy parvarish bilan bog‘laydi."
        ],
        "Connect": ["Связь", "Bog‘lanish"],
        "Share your medical needs and records with our team.": [
            "Расскажите нашей команде о своих медицинских потребностях и отправьте документы.",
            "Tibbiy ehtiyojlaringiz va hujjatlaringizni jamoamiz bilan ulashing."
        ],
        "Consult": ["Консультация", "Konsultatsiya"],
        "We will help you connect with experienced doctors and receive expert medical guidance.": [
            "Мы поможем связаться с опытными врачами и получить экспертную медицинскую консультацию.",
            "Tajribali shifokorlar bilan bog‘lanish va malakali tibbiy maslahat olishda yordam beramiz."
        ],
        "Plan": ["План", "Reja"],
        "Get treatment options, hospital details, estimated costs, and a personalized care plan.": [
            "Получите варианты лечения, информацию о больницах, примерную стоимость и индивидуальный план лечения.",
            "Davolash variantlari, shifoxona ma’lumotlari, taxminiy narxlar va shaxsiy davolash rejasini oling."
        ],
        "Travel": ["Поездка", "Sayohat"],
        "We assist with medical visas, travel arrangements, accommodation, and local support.": [
            "Мы помогаем с медицинской визой, организацией поездки, проживанием и поддержкой на месте.",
            "Tibbiy viza, sayohatni tashkil etish, turar joy va mahalliy yordam masalalarida ko‘maklashamiz."
        ],
        "Treat": ["Лечение", "Davolanish"],
        "Receive coordinated care at leading hospitals with support throughout your treatment.": [
            "Получайте скоординированную помощь в ведущих больницах с поддержкой на протяжении всего лечения.",
            "Yetakchi shifoxonalarda davolanish davomida to‘liq qo‘llab-quvvatlash bilan muvofiqlashtirilgan yordam oling."
        ],
        "Recover": ["Восстановление", "Tiklanish"],
        "Continue your recovery with follow-up coordination and guidance, even after you return home.": [
            "Продолжайте восстановление с последующей координацией и сопровождением даже после возвращения домой.",
            "Uyga qaytganingizdan keyin ham kuzatuv va maslahatlar bilan tiklanishni davom ettiring."
        ],

        // Why India
        "Why Choose India for Treatment?": ["Почему стоит выбрать Индию для лечения?", "Nima uchun davolanish uchun Hindistonni tanlash kerak?"],
        "India has emerged as a major destination for international patients seeking advanced medical treatment, experienced specialists, and comprehensive healthcare services. The country has a large network of private and public hospitals offering specialized treatment across multiple medical disciplines.": [
            "Индия стала одним из ведущих направлений для иностранных пациентов, которые ищут передовое лечение, опытных специалистов и комплексные медицинские услуги. В стране действует большая сеть частных и государственных больниц, предлагающих специализированное лечение по многим медицинским направлениям.",
            "Hindiston zamonaviy davolash, tajribali mutaxassislar va kompleks tibbiy xizmatlar izlayotgan xorijiy bemorlar uchun asosiy yo‘nalishlardan biriga aylandi. Mamlakatda ko‘plab tibbiy yo‘nalishlar bo‘yicha ixtisoslashgan davolashni taklif qiluvchi xususiy va davlat shifoxonalarining katta tarmog‘i mavjud."
        ],
        "Leading hospitals across cities such as New Delhi, Mumbai, Chennai, Hyderabad, Bengaluru, Kolkata, and Ahmedabad provide specialized care in cardiology, oncology, orthopedics, neurology, neurosurgery, gastroenterology, organ transplantation, urology, fertility, cosmetic and reconstructive surgery, and more.": [
            "Ведущие больницы в таких городах, как Нью-Дели, Мумбаи, Ченнаи, Хайдарабад, Бангалор, Калькутта и Ахмадабад, оказывают специализированную помощь в области кардиологии, онкологии, ортопедии, неврологии, нейрохирургии, гастроэнтерологии, трансплантации органов, урологии, лечения бесплодия, косметической и реконструктивной хирургии и многого другого.",
            "Nyu-Dehli, Mumbay, Chennay, Haydarobod, Bengaluru, Kolkata va Ahmadobod kabi shaharlardagi yetakchi shifoxonalar kardiologiya, onkologiya, ortopediya, nevrologiya, neyroxirurgiya, gastroenterologiya, organ transplantatsiyasi, urologiya, bepushtlikni davolash, kosmetik va rekonstruktiv jarrohlik va boshqa yo‘nalishlarda ixtisoslashgan yordam ko‘rsatadi."
        ],
        "Advanced & Robotic Technology": ["Передовые и роботизированные технологии", "Zamonaviy va robotlashtirilgan texnologiyalar"],
        "Connect with specialists across a wide range of medical disciplines and complex treatments.": [
            "Связь со специалистами широкого спектра медицинских направлений и сложных видов лечения.",
            "Keng ko‘lamli tibbiy yo‘nalishlar va murakkab davolash turlari bo‘yicha mutaxassislar bilan bog‘laning."
        ],
        "Experienced Medical Specialists": ["Опытные медицинские специалисты", "Tajribali tibbiy mutaxassislar"],
        "Cost-Effective Treatment": ["Доступная стоимость лечения", "Hamyonbop davolanish"],
        "Access quality healthcare at competitive costs, with transparent treatment estimates.": [
            "Качественная медицинская помощь по конкурентным ценам с прозрачным расчётом стоимости лечения.",
            "Raqobatbardosh narxlarda va shaffof hisob-kitob bilan sifatli tibbiy yordam oling."
        ],
        "Multilingual Translator Support": ["Многоязычная поддержка переводчиков", "Ko‘p tilli tarjimon yordami"],
        "Language assistance and interpreter services to help international patients communicate comfortably with doctors and care teams.": [
            "Языковая поддержка и услуги переводчиков, чтобы иностранные пациенты могли комфортно общаться с врачами и медперсоналом.",
            "Xorijiy bemorlar shifokorlar va tibbiy xodimlar bilan bemalol muloqot qilishlari uchun til yordami va tarjimon xizmatlari."
        ],
        "Travel & Accommodation Support": ["Помощь с поездкой и проживанием", "Sayohat va turar joy bo‘yicha yordam"],
        "Assistance with airport transfers, hotels, local transportation, SIM cards, and other travel needs": [
            "Помощь с трансфером из аэропорта, отелями, местным транспортом, SIM-картами и другими вопросами поездки",
            "Aeroport transferi, mehmonxonalar, mahalliy transport, SIM-kartalar va boshqa sayohat ehtiyojlarida yordam"
        ],
        "Dedicated Medical Concierge": ["Персональный медицинский консьерж", "Shaxsiy tibbiy konsyerj"],
        "A dedicated IndiaMD coordinator to help manage appointments, medical records, hospital coordination, and communication.": [
            "Персональный координатор IndiaMD поможет с записью на приёмы, медицинскими документами, взаимодействием с больницей и общением.",
            "Shaxsiy IndiaMD koordinatori qabulga yozilish, tibbiy hujjatlar, shifoxona bilan muvofiqlashtirish va muloqotda yordam beradi."
        ],
        "Forex & Payment Assistance": ["Помощь с обменом валюты и оплатой", "Valyuta ayirboshlash va to‘lov bo‘yicha yordam"],
        "Support with foreign currency exchange and payment-related requirements during your medical journey.": [
            "Помощь с обменом иностранной валюты и вопросами оплаты во время вашего лечения.",
            "Tibbiy safaringiz davomida xorijiy valyuta ayirboshlash va to‘lov masalalarida yordam."
        ],

        // Patient stories
        "Our Patients Success Stories": ["Истории успеха наших пациентов", "Bemorlarimizning muvaffaqiyat hikoyalari"],
        "\"I had been living with severe knee pain for years and finally decided to look at treatment in India. What I appreciated most was knowing the estimated treatment cost before I travelled. IndiaMD explained what was included and helped me understand the different hospital options. There were no confusing surprises along the way. The surgery went well, and I'm now walking much more comfortably!\"": [
            "«Много лет я страдал от сильной боли в колене и наконец решил пройти лечение в Индии. Больше всего я оценил то, что знал примерную стоимость лечения ещё до поездки. В IndiaMD объяснили, что в неё входит, и помогли разобраться в вариантах больниц. Никаких неприятных сюрпризов по пути не было. Операция прошла успешно, и теперь я хожу гораздо свободнее!»",
            "“Ko‘p yillar davomida tizzamdagi kuchli og‘riq bilan yashadim va nihoyat Hindistonda davolanishga qaror qildim. Eng ko‘p qadrlaganim — safarga chiqishdan oldin davolanishning taxminiy narxini bilganim edi. IndiaMD narxga nimalar kirishini tushuntirib berdi va turli shifoxona variantlarini tushunishimga yordam berdi. Yo‘l davomida hech qanday kutilmagan chalkashliklar bo‘lmadi. Operatsiya muvaffaqiyatli o‘tdi va endi ancha bemalol yuryapman!”"
        ],
        "\"I was travelling to India for the first time and had a lot of questions. I used the IndiaMD app to share my medical reports, keep track of my appointments and stay in touch with the care team. It was helpful to have my information in one place instead of searching through messages and emails. The support continued even after I reached India.\"": [
            "«Я впервые ехал в Индию, и у меня было много вопросов. Я пользовался приложением IndiaMD, чтобы отправлять медицинские заключения, следить за записями на приёмы и оставаться на связи с командой. Было удобно, что вся информация хранится в одном месте и не нужно искать её в сообщениях и письмах. Поддержка продолжалась и после моего приезда в Индию.»",
            "“Men Hindistonga birinchi marta borayotgandim va savollarim ko‘p edi. Tibbiy hisobotlarimni yuborish, qabullarimni kuzatib borish va tibbiy jamoa bilan aloqada bo‘lish uchun IndiaMD ilovasidan foydalandim. Ma’lumotlarimni xabarlar va elektron xatlar orasidan qidirmasdan, bir joyda ko‘rish juda qulay edi. Hindistonga yetib kelganimdan keyin ham yordam davom etdi.”"
        ],
        "\"Our daughter was only seven when we came to India for her heart surgery, so naturally we were very worried. IndiaMD helped us coordinate the hospital, appointments and travel arrangements. The team was especially helpful with the small things that matter when you are travelling with a child. Knowing we had someone to contact whenever we needed help gave us a lot of comfort.\"": [
            "«Нашей дочери было всего семь лет, когда мы приехали в Индию на операцию на сердце, и, конечно, мы очень волновались. IndiaMD помогли нам с больницей, записью на приёмы и организацией поездки. Команда особенно помогла с мелочами, которые так важны, когда путешествуешь с ребёнком. Знание того, что мы можем обратиться за помощью в любой момент, очень нас успокаивало.»",
            "“Qizimiz yurak operatsiyasi uchun Hindistonga kelganimizda atigi yetti yoshda edi, shuning uchun tabiiyki, juda xavotirda edik. IndiaMD bizga shifoxona, qabullar va sayohatni tashkil etishda yordam berdi. Jamoa ayniqsa bola bilan sayohat qilganda muhim bo‘lgan mayda masalalarda juda yordam berdi. Istalgan vaqtda yordam so‘rab murojaat qila olishimizni bilish bizga katta taskin berdi.”"
        ],
        "Parents of Amina.": ["Родители Амины", "Aminaning ota-onasi"],

        // Consultation CTA
        "Start Your Healthcare Journey Today": ["Начните свой путь к здоровью уже сегодня", "Sog‘lik sari yo‘lingizni bugun boshlang"],
        "Get Personalized Treatment Options & Hospital Estimates": ["Получите индивидуальные варианты лечения и расчёт стоимости в больницах", "Shaxsiy davolash variantlari va shifoxona narxlarini oling"],
        "Connect with trusted hospitals and experienced specialists in India. IndiaMD helps international patients with doctor consultations, treatment planning, hospital coordination, travel support, and follow-up care.": [
            "Свяжитесь с надёжными больницами и опытными специалистами в Индии. IndiaMD помогает иностранным пациентам с консультациями врачей, планированием лечения, координацией с больницами, организацией поездки и последующим наблюдением.",
            "Hindistondagi ishonchli shifoxonalar va tajribali mutaxassislar bilan bog‘laning. IndiaMD xorijiy bemorlarga shifokor konsultatsiyalari, davolanishni rejalashtirish, shifoxona bilan muvofiqlashtirish, sayohat va keyingi kuzatuvda yordam beradi."
        ],
        "Chat on WhatsApp": ["Написать в WhatsApp", "WhatsApp orqali yozish"],
        "WhatsApp Chat Directly": ["Написать в WhatsApp", "WhatsApp orqali yozish"],
        "Call Us": ["Позвонить нам", "Qo‘ng‘iroq qiling"],
        "Need Fast Guidance?": ["Нужна быстрая помощь?", "Tezkor maslahat kerakmi?"],
        "Need Guidance?": ["Нужна помощь?", "Maslahat kerakmi?"],
        "WhatsApp Team": ["Команда в WhatsApp", "WhatsApp jamoasi"],

        // Footer
        "JCI & NABH-Accredited Hospitals": ["Больницы с аккредитацией JCI и NABH", "JCI va NABH akkreditatsiyasiga ega shifoxonalar"],
        "Airport Pickup and Drop Service": ["Трансфер из аэропорта и обратно", "Aeroportdan kutib olish va kuzatib qo‘yish"],
        "Multilingual Support": ["Многоязычная поддержка", "Ko‘p tilli yordam"],
        "Transparent Treatment Costs": ["Прозрачная стоимость лечения", "Shaffof davolanish narxlari"],
        "© 2026 IndiaMD International. All rights reserved.": ["© 2026 IndiaMD International. Все права защищены.", "© 2026 IndiaMD International. Barcha huquqlar himoyalangan."]
    };

    // Page-specific dictionaries (e.g. i18n-services.js) register themselves on window.I18N_EXTRA
    Object.assign(T, window.I18N_EXTRA || {});

    const LANG_INDEX = { ru: 0, uz: 1 };
    const originalTitle = document.title;
    // new key: the old one saved "en" for every visitor, which would block auto-detection
    const STORAGE_KEY = 'indiamd-lang-choice';
    const ATTRS = ['placeholder', 'title'];
    const originals = new WeakMap(); // text node -> original English text
    const norm = (s) => s.replace(/\s+/g, ' ').trim();
    const langCurrent = document.getElementById('lang-current');

    function translateText(english, lang) {
        if (lang === 'en') return null;
        const entry = T[norm(english)];
        return entry ? entry[LANG_INDEX[lang]] : null;
    }

    function applyLanguage(lang, remember) {
        if (!(lang in LANG_INDEX)) lang = 'en';

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const parent = node.parentNode;
                if (!parent || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(parent.nodeName)) return NodeFilter.FILTER_REJECT;
                if (parent.closest && parent.closest('[data-no-translate]')) return NodeFilter.FILTER_REJECT;
                return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            }
        });

        let node;
        while ((node = walker.nextNode())) {
            if (!originals.has(node)) originals.set(node, node.nodeValue);
            const english = originals.get(node);
            const translated = translateText(english, lang);
            if (translated === null) {
                if (node.nodeValue !== english) node.nodeValue = english;
            } else {
                // keep surrounding whitespace so inline spacing stays identical
                const lead = english.match(/^\s*/)[0];
                const trail = english.match(/\s*$/)[0];
                node.nodeValue = lead + translated + trail;
            }
        }

        ATTRS.forEach((attr) => {
            document.querySelectorAll('[' + attr + ']').forEach((el) => {
                if (el.closest('[data-no-translate]')) return;
                const key = 'data-i18n-' + attr;
                if (!el.hasAttribute(key)) el.setAttribute(key, el.getAttribute(attr));
                const english = el.getAttribute(key);
                const translated = translateText(english, lang);
                el.setAttribute(attr, translated === null ? english : translated);
            });
        });

        if (originalTitle) document.title = translateText(originalTitle, lang) || originalTitle;
        document.documentElement.lang = lang;
        document.querySelectorAll('.lang-option').forEach((opt) => {
            const active = opt.dataset.lang === lang;
            opt.setAttribute('aria-selected', String(active));
            opt.classList.toggle('bg-surface-container-low', active);
            opt.classList.toggle('font-bold', active);
            opt.querySelector('.lang-check').classList.toggle('invisible', !active);
            if (active && langCurrent) langCurrent.textContent = opt.dataset.short;
        });
        // Only remember a language the visitor picked themselves, so auto-detection keeps working otherwise
        if (remember) {
            try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable */ }
        }
    }

    // ---- Auto-detect language from the visitor's country (device time zone), then browser language ----
    const UZ_TIMEZONES = ['Asia/Tashkent', 'Asia/Samarkand'];
    const RU_TIMEZONES = [
        // Russia
        'Europe/Moscow', 'Europe/Kaliningrad', 'Europe/Samara', 'Europe/Volgograd', 'Europe/Saratov',
        'Europe/Ulyanovsk', 'Europe/Astrakhan', 'Europe/Kirov', 'Europe/Simferopol', 'Asia/Yekaterinburg',
        'Asia/Omsk', 'Asia/Novosibirsk', 'Asia/Barnaul', 'Asia/Tomsk', 'Asia/Novokuznetsk',
        'Asia/Krasnoyarsk', 'Asia/Irkutsk', 'Asia/Chita', 'Asia/Yakutsk', 'Asia/Khandyga',
        'Asia/Vladivostok', 'Asia/Ust-Nera', 'Asia/Magadan', 'Asia/Sakhalin', 'Asia/Srednekolymsk',
        'Asia/Kamchatka', 'Asia/Anadyr',
        // Belarus, Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan (Russian widely used)
        'Europe/Minsk', 'Asia/Almaty', 'Asia/Qostanay', 'Asia/Aqtobe', 'Asia/Aqtau', 'Asia/Atyrau',
        'Asia/Oral', 'Asia/Qyzylorda', 'Asia/Bishkek', 'Asia/Dushanbe', 'Asia/Ashgabat'
    ];

    function detectLanguage() {
        let timeZone = '';
        try { timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* unsupported */ }
        if (UZ_TIMEZONES.includes(timeZone)) return 'uz';
        if (RU_TIMEZONES.includes(timeZone)) return 'ru';

        const browserLangs = (navigator.languages && navigator.languages.length)
            ? navigator.languages : [navigator.language || ''];
        for (const l of browserLangs) {
            const code = String(l).toLowerCase();
            if (code.startsWith('uz')) return 'uz';
            if (code.startsWith('ru')) return 'ru';
            if (code.startsWith('en')) return 'en';
        }
        return 'en';
    }

    let saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage unavailable */ }

    // Header language dropdown
    const switcher = document.getElementById('lang-switcher');
    const toggle = document.getElementById('lang-toggle');
    const menu = document.getElementById('lang-menu');
    const chevron = document.getElementById('lang-chevron');

    function setMenu(open) {
        if (!menu) return;
        menu.classList.toggle('hidden', !open);
        toggle.setAttribute('aria-expanded', String(open));
        if (chevron) chevron.classList.toggle('rotate-180', open);
    }

    if (switcher && toggle && menu) {
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            setMenu(menu.classList.contains('hidden'));
        });
        menu.querySelectorAll('.lang-option').forEach((opt) => {
            opt.addEventListener('click', () => {
                applyLanguage(opt.dataset.lang, true);
                setMenu(false);
            });
        });
        document.addEventListener('click', (e) => {
            if (!switcher.contains(e.target)) setMenu(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setMenu(false);
        });
    }

    // ?lang=ru / ?lang=uz / ?lang=en in the link forces a language (handy for sharing links)
    let urlLang = null;
    try { urlLang = new URLSearchParams(location.search).get('lang'); } catch (e) { /* unsupported */ }

    if (urlLang && ['en', 'ru', 'uz'].includes(urlLang)) {
        applyLanguage(urlLang, true);
    } else if (saved && ['en', 'ru', 'uz'].includes(saved)) {
        applyLanguage(saved, false);
    } else {
        applyLanguage(detectLanguage(), false);
    }
    window.setLanguage = (lang) => applyLanguage(lang, true);
})();
