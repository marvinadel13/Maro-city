"use strict";

/* Replace this sample number with the club's WhatsApp number (country code, no +). */
const WHATSAPP_NUMBER = "212600000000";
const STORAGE_KEY = "maro-city-bookings-v1";
const OPEN_MINUTES = 10 * 60;
const CLOSE_MINUTES = 26 * 60;
const MAX_BOOKING_DAYS = 60;

const ACTIVITIES = {
  football: {
    name: "Five-a-side football",
    shortName: "Football",
    dialogName: "football.",
    icon: "ball",
    resourceLabel: "Choose a pitch",
    resources: [
      { id: "pitch-1", name: "Pitch 1", capacity: 1, offPeak: 250, peak: 300 },
      { id: "pitch-2", name: "Pitch 2", capacity: 1, offPeak: 250, peak: 300 }
    ],
    durations: [
      { value: 1, label: "1 hour" },
      { value: 1.5, label: "1 hour 30 min" },
      { value: 2, label: "2 hours" }
    ],
    quantity: false
  },
  padel: {
    name: "Padel court",
    shortName: "Padel",
    dialogName: "padel.",
    icon: "racket",
    resourceLabel: "Choose a court",
    resources: [
      { id: "court-1", name: "Padel Court 1", capacity: 1, offPeak: 180, peak: 220 },
      { id: "court-2", name: "Padel Court 2", capacity: 1, offPeak: 180, peak: 220 }
    ],
    durations: [
      { value: 1.5, label: "90 minutes" },
      { value: 3, label: "2 × 90 minutes" }
    ],
    quantity: false
  },
  ps5: {
    name: "PS5 experience",
    shortName: "PS5",
    dialogName: "PS5 session.",
    icon: "gamepad",
    resourceLabel: "Choose your space",
    resources: [
      { id: "ps5-lounge", name: "PS5 Lounge", detail: "14 consoles", capacity: 14, offPeak: 35, peak: 45 },
      { id: "vip-room-1", name: "VIP Room 1", detail: "2 consoles", capacity: 2, offPeak: 60, peak: 60 },
      { id: "vip-room-2", name: "VIP Room 2", detail: "2 consoles", capacity: 2, offPeak: 60, peak: 60 },
      { id: "royal-room", name: "Royal Room", detail: "2 consoles", capacity: 2, offPeak: 100, peak: 100 }
    ],
    durations: [
      { value: 1, label: "1 hour" },
      { value: 2, label: "2 hours" },
      { value: 3, label: "3 hours" },
      { value: 5, label: "5 hours" }
    ],
    quantity: true,
    quantityLabel: "Consoles / players",
    maxQuantity: 8
  },
  pc: {
    name: "PC gaming session",
    shortName: "PC cyber",
    dialogName: "PC session.",
    icon: "monitor",
    resourceLabel: "Choose a gaming zone",
    resources: [
      { id: "pc-zone-a", name: "PC Zone A", detail: "15 gaming PCs", capacity: 15, offPeak: 25, peak: 25 },
      { id: "pc-zone-b", name: "PC Zone B", detail: "15 gaming PCs", capacity: 15, offPeak: 25, peak: 25 }
    ],
    durations: [
      { value: 1, label: "1 hour" },
      { value: 2, label: "2 hours" },
      { value: 3, label: "3 hours · 60 MAD deal" },
      { value: 5, label: "5 hours · 100 MAD deal" }
    ],
    quantity: true,
    quantityLabel: "PC stations",
    maxQuantity: 10
  }
};

const PRICING = {
  football: [
    {
      name: "Daytime pitch",
      badge: "Before 17:00",
      price: "250",
      unit: "MAD / hour",
      description: "The full pitch for your squad, with time to settle the score.",
      features: ["Private five-a-side pitch", "Up to 90 minutes or longer", "Pay at the venue"],
      resource: "pitch-1",
      duration: 1
    },
    {
      name: "Prime-time pitch",
      badge: "Most popular",
      price: "300",
      unit: "MAD / hour",
      description: "Peak-hour football under the lights. Bring your best game.",
      features: ["Available from 17:00", "Two pitches to choose from", "Instant booking request"],
      resource: "pitch-1",
      duration: 1,
      featured: true
    },
    {
      name: "The full battle",
      badge: "2 hours",
      price: "500",
      unit: "MAD from",
      description: "Two hours, one pitch and absolutely no excuses at full-time.",
      features: ["120 minutes of play", "Off-peak starting price", "Great for tournaments"],
      resource: "pitch-1",
      duration: 2
    }
  ],
  padel: [
    {
      name: "Daytime padel",
      badge: "Before 17:00",
      price: "180",
      unit: "MAD / 90 min",
      description: "A court for four players and ninety minutes of quick rallies.",
      features: ["Private padel court", "90-minute session", "All levels welcome"],
      resource: "court-1",
      duration: 1.5
    },
    {
      name: "Prime-time padel",
      badge: "Most popular",
      price: "220",
      unit: "MAD / 90 min",
      description: "The evening slot for your weekly padel ritual and rematch.",
      features: ["Available from 17:00", "Two courts to choose from", "Easy group booking"],
      resource: "court-1",
      duration: 1.5,
      featured: true
    },
    {
      name: "Padel marathon",
      badge: "3 hours",
      price: "360",
      unit: "MAD from",
      description: "Two full sessions for when one match is never enough.",
      features: ["Two 90-minute sessions", "Same court, no rushing", "Off-peak starting price"],
      resource: "court-1",
      duration: 3
    }
  ],
  ps5: [
    {
      name: "PS5 Lounge",
      badge: "14 consoles",
      price: "35",
      unit: "MAD / player / hour",
      description: "Jump into the action with your friends in our social gaming lounge.",
      features: ["PlayStation 5 console", "45 MAD from 17:00", "Book up to 8 stations"],
      resource: "ps5-lounge",
      duration: 1
    },
    {
      name: "VIP Room",
      badge: "Private for you",
      price: "60",
      unit: "MAD / player / hour",
      description: "Your own private space, your games and nobody interrupting the squad.",
      features: ["Two private VIP rooms", "Two PS5s per room", "Same price all day"],
      resource: "vip-room-1",
      duration: 1,
      featured: true
    },
    {
      name: "Royal Room",
      badge: "The top tier",
      price: "100",
      unit: "MAD / player / hour",
      description: "The premium Maro City experience for your most important sessions.",
      features: ["Exclusive Royal Room", "Two PS5 stations", "Premium private setup"],
      resource: "royal-room",
      duration: 1
    }
  ],
  pc: [
    {
      name: "Quick session",
      badge: "1 hour",
      price: "25",
      unit: "MAD / player",
      description: "One hour on a high-performance gaming PC. Log in and lock in.",
      features: ["30 gaming PCs", "Two zones to choose from", "Squad seating available"],
      resource: "pc-zone-a",
      duration: 1
    },
    {
      name: "Triple session",
      badge: "Save 15 MAD",
      price: "60",
      unit: "MAD / player",
      description: "Three hours of play for less. More time for one more match.",
      features: ["Three full hours", "Automatic package price", "Book up to 10 PCs"],
      resource: "pc-zone-a",
      duration: 3
    },
    {
      name: "Night owl deal",
      badge: "Best value",
      price: "100",
      unit: "MAD / player",
      description: "Five full hours of PC gaming for one simple price per player.",
      features: ["Five full hours", "Automatic package price", "Perfect for your squad"],
      resource: "pc-zone-a",
      duration: 5,
      featured: true
    }
  ]
};

const state = {
  activity: "football",
  resourceId: "pitch-1",
  duration: 1,
  quantity: 1,
  date: "",
  start: null,
  promoCode: null,
  lastBooking: null
};

const ARABIC = {
  "Open daily": "مفتوح يوميًا",
  "Football · Padel · PS5 · PC gaming · Gym": "كرة القدم · بادل · PS5 · ألعاب الكمبيوتر · الجيم",
  "Maro City home": "الصفحة الرئيسية لمارو سيتي",
  "Main navigation": "القائمة الرئيسية",
  "Experiences": "التجارب",
  "Pricing": "الأسعار",
  "Offers": "العروض",
  "Visit us": "زورونا",
  "My bookings": "حجوزاتي",
  "Book a session": "احجز جلسة",
  "Switch to Arabic": "التبديل إلى العربية",
  "Switch to English": "التبديل إلى الإنجليزية",
  "Maro City — Play. Compete. Repeat.": "مارو سيتي — العب. نافس. كرر.",
  "Open menu": "فتح القائمة",
  "Close menu": "إغلاق القائمة",
  "Copy booking reference": "نسخ رقم الحجز",
  "Book five-a-side football": "احجز ملعب كرة القدم الخماسية",
  "Book a padel court": "احجز ملعب بادل",
  "Book a PS5 session": "احجز جلسة PS5",
  "Book a gaming PC": "احجز جهاز ألعاب",
  "See gym details": "اعرف تفاصيل الجيم",
  "Five-a-side football": "كرة القدم الخماسية",
  "Padel court": "ملعب بادل",
  "PC gaming session": "جلسة ألعاب الكمبيوتر",
  "Gym": "الجيم",
  "football.": "كرة القدم.",
  "padel.": "بادل.",
  "PS5 session.": "جلسة PS5.",
  "PC session.": "جلسة الكمبيوتر.",
  "MAD": "درهم",
  "unavailable": "غير متاح",
  "Pick your": "اختر",
  "From": "ابتداءً من",
  "From here to": "من هنا إلى",
  "Book your": "احجز",
  "My": "حجوزاتي",
  "bookings.": "",
  "Maro City. All rights reserved.": "مارو سيتي. جميع الحقوق محفوظة.",
  "250 MAD": "250 درهم",
  "180 MAD": "180 درهم",
  "35 MAD": "35 درهم",
  "25 MAD": "25 درهم",
  "/ hour": "/ ساعة",
  "/ 90 min": "/ 90 دقيقة",
  "Time": "الوقت",
  "Your language preference could not be saved.": "تعذّر حفظ إعداد اللغة.",
  "MARO10 applied · 10% off your session.": "تم تطبيق MARO10 · خصم 10% على جلستك.",
  "EARLY20 applied · 20% off your session.": "تم تطبيق EARLY20 · خصم 20% على جلستك.",
  "Your city. Your game.": "مدينتك. لعبتك.",
  "PLAY.": "العب.",
  "COMPETE.": "نافس.",
  "REPEAT.": "وكرر.",
  "Five ways to bring your people together. One destination for football, padel, gaming and training.": "خمس تجارب تجمعك بأصدقائك. وجهة واحدة لكرة القدم والبادل والألعاب الإلكترونية والتمرين.",
  "Book your session": "احجز جلستك",
  "Explore the club": "اكتشف النادي",
  "Club statistics": "إحصائيات النادي",
  "Football &": "كرة القدم و",
  "padel courts": "ملاعب البادل",
  "PS5 &": "أجهزة PS5 و",
  "gaming stations": "محطات الألعاب",
  "Days a week": "أيام في الأسبوع",
  "of pure play": "من اللعب الممتع",
  "Football player striking a ball on the pitch": "لاعب كرة قدم يركل الكرة في الملعب",
  "MARO CITY · EST. FOR THE LOVE OF THE GAME": "مارو سيتي · تأسسنا حبًا باللعب",
  "Today at Maro City": "اليوم في مارو سيتي",
  "All experiences open": "جميع التجارب متاحة",
  "10:00 — late night": "10:00 — وقت متأخر",
  "GOOD GAMES · GREAT PEOPLE · ": "ألعاب رائعة · أصدقاء رائعون · ",
  "01 city.": "مدينة واحدة.",
  "Every kind": "كل أنواع",
  "of game.": "الألعاب.",
  "Scroll to explore": "مرر لاستكشاف المزيد",
  "Five-a-side": "كرة القدم الخماسية",
  "Padel club": "نادي البادل",
  "PS5 rooms": "غرف PS5",
  "PC cyber": "ألعاب الكمبيوتر",
  "Good energy only": "أجواء رائعة دائمًا",
  "The Maro City line-up": "تجارب مارو سيتي",
  "Pick your ": "اختر ",
  "playground.": "مساحتك للعب.",
  "From match point to full-time, strength training to casual games—there’s always a reason to come back.": "من نقطة الفوز حتى صافرة النهاية، ومن تمارين القوة إلى اللعب الممتع—دائمًا ما يدعوك سبب للعودة.",
  "02 pitches": "ملعبان",
  "Five-a-side": "كرة القدم الخماسية",
  "Fast games, big energy. Bring your squad and own the pitch.": "مباريات سريعة وحماس كبير. اجمع فريقك وسيطر على الملعب.",
  "From ": "ابتداءً من ",
  " / hour": " / ساعة",
  "Book five-a-side football": "احجز ملعب كرة القدم الخماسية",
  "02 courts": "ملعبا بادل",
  "Two men playing padel on a blue court": "رجلان يلعبان البادل في ملعب أزرق",
  "Quick rallies, easy laughs and your new favorite weekly ritual.": "تبادلات سريعة وضحكات جميلة، وموعدك الأسبوعي المفضل الجديد.",
  " / 90 min": " / 90 دقيقة",
  "Book a padel court": "احجز ملعب بادل",
  "20 PS5 consoles": "20 جهاز PS5",
  "PlayStation controller and gaming setup": "يد تحكم بلايستيشن وتجهيزات ألعاب",
  "PS5 experience": "تجربة PS5",
  "Squad up in the lounge, a private VIP room or the Royal room.": "العب مع أصدقائك في الصالة أو غرفة VIP خاصة أو الغرفة الملكية.",
  "Book a PS5 session": "احجز جلسة PS5",
  "30 gaming PCs": "30 جهاز كمبيوتر للألعاب",
  "High performance gaming PC setup": "جهاز كمبيوتر عالي الأداء للألعاب",
  "Powerful setups, smooth gameplay and your whole squad online.": "أجهزة قوية ولعب سلس وفريقك كاملًا متصل بالإنترنت.",
  "Book a gaming PC": "احجز جهاز ألعاب",
  "Pricing soon": "الأسعار قريبًا",
  "Gym prices": "أسعار الجيم",
  "coming soon": "قريبًا",
  "Train your way with gym equipment and free weights.": "تمرّن بطريقتك مع أجهزة الجيم والأوزان الحرة.",
  "Gym training equipment": "أجهزة التمرين في الجيم",
  "Gym equipment": "أجهزة الجيم",
  "Friends enjoying a gaming arena": "أصدقاء يستمتعون بصالة الألعاب",
  "Football players together": "لاعبو كرة قدم معًا",
  "ways to": "طريقة لـ",
  "play your way": "اللعب بأسلوبك",
  "More than a booking": "أكثر من مجرد حجز",
  "Come for the game.": "تعال من أجل اللعب.",
  "Stay for the vibe.": "وابقَ من أجل الأجواء.",
  "Maro City brings your favorite ways to play under one roof. Train, compete, celebrate or simply hang out—this is your home turf.": "تجمع مارو سيتي تجارب اللعب المفضلة لديك في مكان واحد. تدرّب أو نافس أو احتفل أو استمتع بوقتك—هذا ملعبك.",
  "Something for every squad": "تجربة تناسب كل فريق",
  "Two pitches, two padel courts, 50 gaming stations and a gym.": "ملعبان لكرة القدم، وملعبان للبادل، و50 محطة ألعاب، وجيم.",
  "Your space, your style": "مساحتك وبأسلوبك",
  "Standard gaming, private VIP rooms and the exclusive Royal room.": "ألعاب عادية وغرف VIP خاصة والغرفة الملكية الحصرية.",
  "Easy from start to play": "من الحجز إلى اللعب بسهولة",
  "Choose your experience, reserve a time and pay at the venue.": "اختر تجربتك واحجز موعدك وادفع في النادي.",
  "Find your next session": "اعثر على جلستك القادمة",
  "Simple, clear pricing": "أسعار واضحة وبسيطة",
  "Know the score": "اعرف التكلفة",
  "before you play.": "قبل أن تلعب.",
  "See clear session rates across our games, with gym membership details coming soon.": "تعرّف على أسعار جلسات الألعاب بوضوح، وتفاصيل اشتراكات الجيم قريبًا.",
  "Pricing categories": "فئات الأسعار",
  "Football": "كرة القدم",
  "Padel": "بادل",
  "PS5": "PS5",
  "Gym pricing": "أسعار الجيم",
  "Prices coming soon": "الأسعار قريبًا",
  "Gym prices are being finalized.": "يجري تحديد أسعار الجيم.",
  "Free weights": "أوزان حرة",
  "Prices are in Moroccan dirhams. Off-peak rates apply before 17:00. Gym membership prices coming soon. Pay at the venue.": "الأسعار بالدرهم المغربي. تطبق أسعار الأوقات الهادئة قبل 17:00. أسعار اشتراكات الجيم قريبًا. الدفع في النادي.",
  "More play, less pay": "لعب أكثر بتكلفة أقل",
  "Offers worth": "عروض تستحق",
  "showing up for.": "أن تأتي من أجلها.",
  "View my bookings": "عرض حجوزاتي",
  "New players": "لاعبون جدد",
  "% OFF": "% خصم",
  "Your first session": "جلستك الأولى",
  "Take 10% off any experience when you make your first Maro City booking.": "احصل على خصم 10% على أي تجربة عند إجراء أول حجز لك في مارو سيتي.",
  "Tap to copy code": "اضغط لنسخ الرمز",
  "Early squad": "الفريق المبكر",
  "Daytime pitch deal": "عرض الملاعب النهاري",
  "Save 20% on football and padel, Sunday to Thursday before 18:00.": "وفّر 20% على كرة القدم والبادل من الأحد إلى الخميس قبل الساعة 18:00.",
  "Night owls": "عشاق السهر",
  "Five-hour PC session": "جلسة كمبيوتر لخمس ساعات",
  "Five full hours of PC gaming for only 100 MAD per player. Squad up and stay late.": "خمس ساعات كاملة من ألعاب الكمبيوتر مقابل 100 درهم فقط لكل لاعب. اجمع فريقك والعب حتى وقت متأخر.",
  "Book the night deal": "احجز عرض السهرة",
  "Automatically applied": "يُطبّق تلقائيًا",
  "Your next game, sorted": "لعبتك القادمة أصبحت جاهزة",
  "From here to ": "من هنا إلى ",
  "game on.": "هيا نلعب!",
  "Choose your game": "اختر لعبتك",
  "Football, padel, PS5 or PC. Pick the experience that fits your squad.": "كرة القدم أو البادل أو PS5 أو الكمبيوتر. اختر التجربة المناسبة لفريقك.",
  "Find your time": "اختر موعدك",
  "Select a date, duration and available slot. Your price updates instantly.": "اختر التاريخ والمدة والموعد المتاح. سيتحدث السعر فورًا.",
  "Show up & play": "تعال والعب",
  "Send your request on WhatsApp, get confirmation and pay at the venue.": "أرسل طلبك عبر واتساب، واحصل على التأكيد، وادفع في النادي.",
  "Your game plan": "خطتك للعب",
  "My ": "حجوزاتي ",
  "bookings.": "",
  "Enter the phone number used for your booking to see your upcoming sessions, saved on this device.": "أدخل رقم الهاتف المستخدم في الحجز لعرض جلساتك القادمة المحفوظة على هذا الجهاز.",
  "No account needed.": "لا حاجة إلى حساب.",
  "Your phone number is your key.": "رقم هاتفك هو مفتاحك.",
  "Phone number": "رقم الهاتف",
  "e.g. +212 6 12 34 56 78": "مثال: ‎+212 6 12 34 56 78",
  "Find bookings": "ابحث عن الحجوزات",
  "Ready when you are": "نحن جاهزون متى كنت جاهزًا",
  "Your upcoming Maro City sessions will appear here.": "ستظهر هنا جلساتك القادمة في مارو سيتي.",
  "Book your first session": "احجز جلستك الأولى",
  "Find your way to fun": "طريقك إلى المتعة",
  "Your next game is": "لعبتك القادمة",
  "closer than you think.": "أقرب مما تتخيل.",
  "Come for a quick match, a late-night session or a full day with your favorite people.": "تعال لمباراة سريعة أو جلسة ليلية أو يوم كامل مع الأشخاص المفضلين لديك.",
  "Find us": "موقعنا",
  "Maro City · Your City, Morocco": "مارو سيتي · مدينتك، المغرب",
  "Opening hours": "ساعات العمل",
  "Every day · 10:00 — 02:00": "يوميًا · 10:00 — 02:00",
  "Call the club": "اتصل بالنادي",
  "Get directions": "احصل على الاتجاهات",
  "Stylized map showing Maro City location": "خريطة توضيحية لموقع مارو سيتي",
  "City center": "وسط المدينة",
  "Your neighborhood": "حيّك",
  "MARO CITY": "مارو سيتي",
  "See you on the pitch": "نراك في الملعب",
  "Open today": "مفتوح اليوم",
  "The only thing missing is you": "أنت فقط ما ينقصنا",
  "READY TO": "هل أنت مستعد",
  "MAKE IT COUNT?": "لتصنع الفرق؟",
  "Your squad is waiting. Your court is calling. Your next high score is right around the corner.": "فريقك ينتظرك وملعبك يناديك، وإنجازك القادم أقرب مما تتصور.",
  "One city. Every kind of game.": "مدينة واحدة. كل أنواع الألعاب.",
  "Made for players, by players.": "صنعه لاعبون من أجل اللاعبين.",
  "Explore": "اكتشف",
  "Your club": "ناديك",
  "Follow the action": "تابع أجواء اللعب",
  "Instagram": "إنستغرام",
  "Call us": "اتصل بنا",
  "All rights reserved.": "جميع الحقوق محفوظة.",
  "Play hard. Be kind. Repeat.": "العب بحماس. كن لطيفًا. وكرر.",
  "Reserve your spot": "احجز مكانك",
  "Book your ": "احجز ",
  "session.": "جلستك.",
  "Close booking": "إغلاق الحجز",
  "Choose your experience": "اختر تجربتك",
  "Set up your session": "جهّز جلستك",
  "Date": "التاريخ",
  "Duration": "المدة",
  "Players / stations": "اللاعبون / الأجهزة",
  "Pick an available time": "اختر موعدًا متاحًا",
  "unavailable": "غير متاح",
  "Available": "متاح",
  "Unavailable": "غير متاح",
  "Open until 02:00": "مفتوح حتى 02:00",
  "Your details": "بياناتك",
  "Full name": "الاسم الكامل",
  "Your name": "اسمك",
  "Anything we should know?": "هل هناك ما ينبغي أن نعرفه؟",
  "Optional": "اختياري",
  "Team name, occasion, special request...": "اسم الفريق أو المناسبة أو أي طلب خاص...",
  "Your session": "جلستك",
  "Choose a date": "اختر تاريخًا",
  "Choose a time": "اختر موعدًا",
  "Promo code": "رمز الخصم",
  "Enter code": "أدخل الرمز",
  "Apply": "تطبيق",
  "Subtotal": "المجموع الفرعي",
  "Discount": "الخصم",
  "Total": "الإجمالي",
  "No online payment. Pay at the venue.": "لا يوجد دفع إلكتروني. ادفع في النادي.",
  "Select a time to continue": "اختر موعدًا للمتابعة",
  "Request booking · ": "اطلب الحجز · ",
  "Your request is saved on this device. Final confirmation happens on WhatsApp.": "سيُحفظ طلبك على هذا الجهاز. يتم التأكيد النهائي عبر واتساب.",
  "Close confirmation": "إغلاق التأكيد",
  "Request saved": "تم حفظ الطلب",
  "You’re nearly": "أوشكت على",
  "game on.": "بدء اللعب!",
  "Send your request to Maro City on WhatsApp for final confirmation. Your booking reference is:": "أرسل طلبك إلى مارو سيتي عبر واتساب للتأكيد النهائي. رقم الحجز هو:",
  "Confirm on WhatsApp": "أكّد عبر واتساب",
  "Add to calendar": "أضف إلى التقويم",
  "View in My bookings": "عرض حجوزاتي",
  "Session passed": "انتهت الجلسة",
  "Pending confirmation": "بانتظار التأكيد",
  "player / station": "لاعب / جهاز",
  "players / stations": "لاعبون / أجهزة",
  "Cancel": "إلغاء",
  "No bookings found": "لم يتم العثور على حجوزات",
  "We couldn't find a session for that number on this device.": "لم نعثر على جلسة لهذا الرقم على هذا الجهاز.",
  "Choose a date to see available times.": "اختر تاريخًا لعرض المواعيد المتاحة.",
  "No times fit this duration. Try a shorter session.": "لا توجد مواعيد تناسب هذه المدة. جرّب جلسة أقصر.",
  "Choose a time · ": "اختر موعدًا · ",
  "Package deal": "عرض الباقة",
  "Automatic package deal": "عرض الباقة التلقائي",
  "MARO10 for 10% off · EARLY20 for eligible pitches.": "استخدم MARO10 لخصم 10% أو EARLY20 للملاعب المشمولة.",
  " is applied to this session.": " مطبق على هذه الجلسة.",
  "1 hour": "ساعة واحدة",
  "1 hour 30 min": "ساعة و30 دقيقة",
  "2 hours": "ساعتان",
  "90 minutes": "90 دقيقة",
  "2 × 90 minutes": "جلستان × 90 دقيقة",
  "3 hours": "3 ساعات",
  "5 hours": "5 ساعات",
  "3 hours · 60 MAD deal": "3 ساعات · عرض 60 درهمًا",
  "5 hours · 100 MAD deal": "5 ساعات · عرض 100 درهم",
  "Choose a pitch": "اختر ملعبًا",
  "Choose a court": "اختر ملعب بادل",
  "Choose your space": "اختر مساحتك",
  "Choose a gaming zone": "اختر منطقة الألعاب",
  "Consoles / players": "الأجهزة / اللاعبون",
  "PC stations": "أجهزة الكمبيوتر",
  "Pitch 1": "الملعب 1",
  "Pitch 2": "الملعب 2",
  "Padel Court 1": "ملعب البادل 1",
  "Padel Court 2": "ملعب البادل 2",
  "PS5 Lounge": "صالة PS5",
  "VIP Room 1": "غرفة VIP 1",
  "VIP Room 2": "غرفة VIP 2",
  "Royal Room": "الغرفة الملكية",
  "PC Zone A": "منطقة الكمبيوتر A",
  "PC Zone B": "منطقة الكمبيوتر B",
  "14 consoles": "14 جهازًا",
  "2 consoles": "جهازان",
  "15 gaming PCs": "15 جهاز كمبيوتر للألعاب",
  "2 pitches": "ملعبان",
  "2 courts": "ملعبا بادل",
  "20 consoles": "20 جهازًا",
  "30 PCs": "30 جهاز كمبيوتر",
  "Consoles / players": "الأجهزة / اللاعبون",
  "players": "لاعبون",
  "player": "لاعب",
  "PCs": "أجهزة كمبيوتر",
  "PC": "كمبيوتر",
  "1h 30m": "ساعة و30 دقيقة",
  "2 × 90m": "جلستان × 90 دقيقة",
  "Daytime pitch": "ملعب نهاري",
  "Before 17:00": "قبل 17:00",
  "MAD / hour": "درهم / ساعة",
  "The full pitch for your squad, with time to settle the score.": "ملعب كامل لفريقك ووقت كافٍ لحسم النتيجة.",
  "Private five-a-side pitch": "ملعب كرة قدم خماسية خاص",
  "Up to 90 minutes or longer": "90 دقيقة أو أكثر",
  "Pay at the venue": "الدفع في النادي",
  "Prime-time pitch": "ملعب وقت الذروة",
  "Most popular": "الأكثر طلبًا",
  "Peak-hour football under the lights. Bring your best game.": "كرة قدم في أوقات الذروة تحت الأضواء. أظهر أفضل ما لديك.",
  "Available from 17:00": "متاح ابتداءً من 17:00",
  "Two pitches to choose from": "ملعبان للاختيار",
  "Instant booking request": "طلب حجز فوري",
  "The full battle": "المواجهة الكاملة",
  "2 hours": "ساعتان",
  "MAD from": "درهم ابتداءً من",
  "Two hours, one pitch and absolutely no excuses at full-time.": "ساعتان وملعب واحد، ولا أعذار عند صافرة النهاية.",
  "120 minutes of play": "120 دقيقة من اللعب",
  "Off-peak starting price": "سعر بداية الأوقات الهادئة",
  "Great for tournaments": "مثالي للبطولات",
  "Daytime padel": "بادل نهاري",
  "MAD / 90 min": "درهم / 90 دقيقة",
  "A court for four players and ninety minutes of quick rallies.": "ملعب لأربعة لاعبين و90 دقيقة من التبادلات السريعة.",
  "Private padel court": "ملعب بادل خاص",
  "90-minute session": "جلسة لمدة 90 دقيقة",
  "All levels welcome": "مناسب لجميع المستويات",
  "Prime-time padel": "بادل وقت الذروة",
  "The evening slot for your weekly padel ritual and rematch.": "موعد مسائي لروتين البادل الأسبوعي ومباراة الإعادة.",
  "Two courts to choose from": "ملعبان للاختيار",
  "Easy group booking": "حجز جماعي بسهولة",
  "Padel marathon": "ماراثون البادل",
  "3 hours": "3 ساعات",
  "Two full sessions for when one match is never enough.": "جلستان كاملتان عندما لا تكفي مباراة واحدة.",
  "Two 90-minute sessions": "جلستان مدة كل منهما 90 دقيقة",
  "Same court, no rushing": "الملعب نفسه، دون استعجال",
  "PS5 Lounge": "صالة PS5",
  "MAD / player / hour": "درهم / لاعب / ساعة",
  "Jump into the action with your friends in our social gaming lounge.": "انضم إلى أصدقائك في صالة الألعاب الاجتماعية.",
  "PlayStation 5 console": "جهاز PlayStation 5",
  "45 MAD from 17:00": "45 درهمًا ابتداءً من 17:00",
  "Book up to 8 stations": "احجز حتى 8 أجهزة",
  "VIP Room": "غرفة VIP",
  "Private for you": "مساحة خاصة بك",
  "Your own private space, your games and nobody interrupting the squad.": "مساحتك الخاصة وألعابك، دون مقاطعة فريقك.",
  "Two private VIP rooms": "غرفتا VIP خاصتان",
  "Two PS5s per room": "جهازا PS5 في كل غرفة",
  "Same price all day": "السعر نفسه طوال اليوم",
  "Royal Room": "الغرفة الملكية",
  "The top tier": "تجربة من الطراز الأول",
  "The premium Maro City experience for your most important sessions.": "تجربة مارو سيتي المميزة لأهم جلساتك.",
  "Exclusive Royal Room": "الغرفة الملكية الحصرية",
  "Two PS5 stations": "جهازا PS5",
  "Premium private setup": "تجهيز خاص ومميز",
  "Quick session": "جلسة سريعة",
  "MAD / player": "درهم / لاعب",
  "One hour on a high-performance gaming PC. Log in and lock in.": "ساعة على جهاز ألعاب عالي الأداء. سجّل دخولك وابدأ اللعب.",
  "Two zones to choose from": "منطقتان للاختيار",
  "Squad seating available": "أماكن جلوس متاحة للفريق",
  "Triple session": "جلسة ثلاثية",
  "Save 15 MAD": "وفّر 15 درهمًا",
  "Three hours of play for less. More time for one more match.": "ثلاث ساعات من اللعب بسعر أقل، ووقت إضافي لمباراة أخرى.",
  "Three full hours": "ثلاث ساعات كاملة",
  "Automatic package price": "سعر الباقة تلقائي",
  "Book up to 10 PCs": "احجز حتى 10 أجهزة",
  "Night owl deal": "عرض السهرة",
  "Best value": "أفضل قيمة",
  "Five full hours of PC gaming for one simple price per player.": "خمس ساعات كاملة من ألعاب الكمبيوتر بسعر موحد لكل لاعب.",
  "Five full hours": "خمس ساعات كاملة",
  "Perfect for your squad": "مثالي لفريقك",
  "Book this session": "احجز هذه الجلسة",
  "Enter a promo code first.": "أدخل رمز الخصم أولًا.",
  "MARO10 applied · 10% off your session.": "تم تطبيق MARO10 · خصم 10% على جلستك.",
  "EARLY20 is only valid for football and padel.": "رمز EARLY20 صالح لكرة القدم والبادل فقط.",
  "Choose a date and time before applying EARLY20.": "اختر التاريخ والموعد قبل تطبيق EARLY20.",
  "EARLY20 applies Sunday–Thursday before 18:00.": "يسري EARLY20 من الأحد إلى الخميس قبل 18:00.",
  "EARLY20 applied · 20% off your session.": "تم تطبيق EARLY20 · خصم 20% على جلستك.",
  "That code is not recognized. Try MARO10 or EARLY20.": "هذا الرمز غير معروف. جرّب MARO10 أو EARLY20.",
  "Your browser could not save this booking.": "تعذّر على المتصفح حفظ هذا الحجز.",
  "That time has just become unavailable. Please choose another.": "أصبح هذا الموعد غير متاح للتو. يرجى اختيار موعد آخر.",
  "EARLY20 was removed because this date is not eligible.": "تمت إزالة EARLY20 لأن هذا التاريخ غير مشمول.",
  "EARLY20 was removed because this time is not eligible.": "تمت إزالة EARLY20 لأن هذا الموعد غير مشمول.",
  "Booking reference copied.": "تم نسخ رقم الحجز.",
  "Calendar file downloaded.": "تم تنزيل ملف التقويم.",
  "Could not copy automatically. Please copy it manually.": "تعذر النسخ تلقائيًا. يرجى نسخه يدويًا.",
  "That time has just become unavailable. Please choose another.": "أصبح هذا الموعد غير متاح للتو. يرجى اختيار موعد آخر.",
  "Booking ": "الحجز ",
  "Experience: ": "التجربة: ",
  "Space: ": "المكان: ",
  "Date: ": "التاريخ: ",
  "Time: ": "الوقت: ",
  "Duration: ": "المدة: ",
  "Players / stations: ": "اللاعبون / الأجهزة: ",
  "Total: ": "الإجمالي: ",
  "Name: ": "الاسم: ",
  "Phone: ": "الهاتف: ",
  "Note: ": "ملاحظة: ",
  "Hi Maro City! I'd like to confirm my booking request.": "مرحبًا مارو سيتي! أود تأكيد طلب الحجز.",
  "Please confirm availability. Thank you!": "يرجى تأكيد التوفر. شكرًا لكم!",
  "Experience": "التجربة",
  "Your space": "مساحتك",
  "Reference": "رقم الحجز",
  "copied. Use it in your booking.": "تم نسخه. استخدمه في حجزك.",
  "Cancel booking ": "إلغاء الحجز ",
  "? This will release the reserved time.": "؟ سيؤدي ذلك إلى إتاحة الموعد المحجوز."
};

const LANGUAGE_KEY = "maro-city-language";
const RTL_DYNAMIC_SELECTORS = "#pricing-content, #activity-picker, #booking-resource, #booking-duration, #booking-quantity, #time-slots, #bookings-list, #success-summary, #summary-title, #summary-date, #summary-time, #summary-resource, #dialog-activity-title, #promo-message, #confirm-booking, #toast";
let currentLanguage = "en";
try {
  currentLanguage = localStorage.getItem(LANGUAGE_KEY) === "ar" ? "ar" : "en";
} catch (error) {
  currentLanguage = "en";
}

function t(value) {
  const translation = ARABIC[value];
  return currentLanguage === "ar" && translation !== undefined ? translation : value;
}

function applyLanguage(language) {
  currentLanguage = language === "ar" ? "ar" : "en";
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.title = t("Maro City — Play. Compete. Repeat.");

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest(RTL_DYNAMIC_SELECTORS)) continue;
    if (node.__englishText === undefined) node.__englishText = node.nodeValue;
    const original = node.__englishText;
    const trimmed = original.trim();
    const translated = currentLanguage === "ar" ? ARABIC[trimmed] : undefined;
    node.nodeValue = translated !== undefined
      ? original.replace(trimmed, translated)
      : original;
  }

  $$("[aria-label], [title], [placeholder], img[alt]").forEach(element => {
    ["aria-label", "title", "placeholder", "alt"].forEach(attribute => {
      const value = element.getAttribute(attribute);
      if (!value) return;
      const english = Object.keys(ARABIC).find(key => ARABIC[key] === value);
        const key = english || value;
        if (currentLanguage === "ar" && ARABIC[key]) element.setAttribute(attribute, ARABIC[key]);
        else if (currentLanguage === "en" && english) element.setAttribute(attribute, english);
    });
  });

  const toggle = $("#language-toggle");
  toggle.textContent = currentLanguage === "ar" ? "English" : "العربية";
  toggle.setAttribute("aria-label", t(currentLanguage === "ar" ? "Switch to English" : "Switch to Arabic"));
  toggle.lang = currentLanguage === "ar" ? "en" : "ar";
  renderPricing($(".pricing-tab.active")?.dataset.pricing || "football");
  renderActivityPicker();
  populateResources();
  populateDurations();
  populateQuantities();
  renderTimeSlots();
  updateSummary();
  renderBookings();
  try {
    localStorage.setItem(LANGUAGE_KEY, currentLanguage);
  } catch (error) {
    showToast("Your language preference could not be saved.");
  }
}

const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
const pad = value => String(value).padStart(2, "0");
const bookingDialog = $("#booking-dialog");
const successDialog = $("#success-dialog");
const bookingForm = $("#booking-form");
let lookupPhone = "";
let toastTimer;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"/></svg>`;
}

function toISODate(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseISODate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day, 12, 0, 0);
}

function addDays(dateString, days) {
  const date = parseISODate(dateString);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

function formatDate(dateString, includeYear = true) {
  if (!dateString) return t("Choose a date");
  return new Intl.DateTimeFormat(currentLanguage === "ar" ? "ar-MA" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    ...(includeYear ? { year: "numeric" } : {})
  }).format(parseISODate(dateString));
}

function formatTime(totalMinutes) {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  return `${pad(Math.floor(normalized / 60))}:${pad(normalized % 60)}`;
}

function formatMoney(amount) {
  const locale = currentLanguage === "ar" ? "ar-MA" : "en-US";
  const currency = currentLanguage === "ar" ? " د.م." : " MAD";
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(Math.round(amount))}${currency}`;
}

function formatDuration(hours) {
  if (currentLanguage === "ar") {
    if (hours === 1.5) return "ساعة و30 دقيقة";
    if (hours === 3 && state.activity === "padel") return "جلستان × 90 دقيقة";
    return `${hours} ${hours === 1 ? "ساعة" : "ساعات"}`;
  }
  if (hours === 1.5) return "1h 30m";
  if (hours === 3 && state.activity === "padel") return "2 × 90m";
  return `${hours}h`;
}

function normalizePhone(phone) {
  return String(phone).replace(/\D/g, "");
}

function getActivity() {
  return ACTIVITIES[state.activity];
}

function getResource(activityKey = state.activity, resourceId = state.resourceId) {
  return ACTIVITIES[activityKey].resources.find(resource => resource.id === resourceId);
}

function getBookings() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch (error) {
    return [];
  }
}

function saveBookings(bookings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    return true;
  } catch (error) {
    showToast("Your browser could not save this booking.");
    return false;
  }
}

function createReference() {
  const timePart = Date.now().toString(36).slice(-5).toUpperCase();
  const randomPart = Math.random().toString(36).slice(2, 4).toUpperCase();
  return `MC-${timePart}${randomPart}`;
}

function calculatePricing(activityKey = state.activity, options = {}) {
  const activity = ACTIVITIES[activityKey];
  const resource = getResource(activityKey, options.resourceId || state.resourceId) || activity.resources[0];
  const duration = Number(options.duration ?? state.duration);
  const quantity = activity.quantity ? Number(options.quantity ?? state.quantity) : 1;
  const start = options.start !== undefined ? options.start : state.start;
  const date = options.date || state.date;
  const promoCode = options.promoCode !== undefined ? options.promoCode : state.promoCode;
  let baseTotal = 0;

  if (activity.quantity) {
    for (let minute = 0; minute < duration * 60; minute += 30) {
      const slotMinute = start === null ? OPEN_MINUTES + minute : start + minute;
      const hour = Math.floor((slotMinute % 1440) / 60);
      const hourlyRate = hour < 17 ? resource.offPeak : resource.peak;
      baseTotal += (hourlyRate / 2) * quantity;
    }
  } else {
    for (let minute = 0; minute < duration * 60; minute += 30) {
      const slotMinute = start === null ? OPEN_MINUTES + minute : start + minute;
      const hour = Math.floor((slotMinute % 1440) / 60);
      baseTotal += (hour < 17 ? resource.offPeak : resource.peak) / 2;
    }
  }

  let automaticDiscount = 0;
  if (activityKey === "pc" && duration === 3) automaticDiscount = Math.max(0, baseTotal - 60 * quantity);
  if (activityKey === "pc" && duration === 5) automaticDiscount = Math.max(0, baseTotal - 100 * quantity);

  let promoDiscount = 0;
  let appliedOffer = automaticDiscount > 0 ? "Automatic package deal" : "";
  if (promoCode === "MARO10") {
    promoDiscount = baseTotal * 0.10;
  }
  if (promoCode === "EARLY20" && isEarlyPromoEligible(activityKey, date, start)) {
    promoDiscount = baseTotal * 0.20;
  }

  const discount = Math.max(automaticDiscount, promoDiscount);
  if (promoDiscount >= automaticDiscount && promoDiscount > 0) appliedOffer = promoCode;

  return {
    subtotal: Math.round(baseTotal),
    discount: Math.round(discount),
    total: Math.max(0, Math.round(baseTotal - discount)),
    appliedOffer
  };
}

function isEarlyPromoEligible(activityKey = state.activity, date = state.date, start = state.start) {
  if (!["football", "padel"].includes(activityKey) || !date || start === null) return false;
  const day = parseISODate(date).getDay();
  return [0, 1, 2, 3, 4].includes(day) && start < 18 * 60;
}

function validatePromo(code) {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return { valid: false, message: t("Enter a promo code first.") };
  if (normalized === "MARO10") return { valid: true, code: normalized, message: t("MARO10 applied · 10% off your session.") };
  if (normalized === "EARLY20") {
    if (!["football", "padel"].includes(state.activity)) {
      return { valid: false, message: t("EARLY20 is only valid for football and padel.") };
    }
    if (!state.date || state.start === null) {
      return { valid: false, message: t("Choose a date and time before applying EARLY20.") };
    }
    if (!isEarlyPromoEligible()) {
      return { valid: false, message: t("EARLY20 applies Sunday–Thursday before 18:00.") };
    }
    return { valid: true, code: normalized, message: t("EARLY20 applied · 20% off your session.") };
  }
  return { valid: false, message: t("That code is not recognized. Try MARO10 or EARLY20.") };
}

function renderPricing(activityKey) {
  $$(".pricing-tab").forEach(tab => {
    const active = tab.dataset.pricing === activityKey;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  if (activityKey === "gym") {
    $("#pricing-content").innerHTML = `
      <article class="price-card featured">
        <div class="price-card__top">
          <span class="price-card__icon">${icon("dumbbell")}</span>
          <span class="price-card__badge">${escapeHTML(t("Pricing soon"))}</span>
        </div>
        <h3>${escapeHTML(t("Gym pricing"))}</h3>
        <p class="price-card__description">${escapeHTML(t("Gym prices are being finalized."))}</p>
        <div class="price-card__price"><strong>—</strong><span>${escapeHTML(t("Prices coming soon"))}</span></div>
        <ul class="price-card__features">
          ${["Gym equipment", "Free weights"].map(feature => `<li>${icon("check")}${escapeHTML(t(feature))}</li>`).join("")}
        </ul>
        <a class="price-card__book" href="#visit">${escapeHTML(t("Visit us"))} ${icon("arrow-up-right")}</a>
      </article>
    `;
    return;
  }

  $("#pricing-content").innerHTML = PRICING[activityKey].map(card => `
    <article class="price-card${card.featured ? " featured" : ""}">
      <div class="price-card__top">
        <span class="price-card__icon">${icon(ACTIVITIES[activityKey].icon)}</span>
        <span class="price-card__badge">${escapeHTML(t(card.badge))}</span>
      </div>
      <h3>${escapeHTML(t(card.name))}</h3>
      <p class="price-card__description">${escapeHTML(t(card.description))}</p>
      <div class="price-card__price"><strong>${escapeHTML(card.price)}</strong><span>${escapeHTML(t(card.unit))}</span></div>
      <ul class="price-card__features">
        ${card.features.map(feature => `<li>${icon("check")}${escapeHTML(t(feature))}</li>`).join("")}
      </ul>
      <button class="price-card__book" type="button" data-book-activity="${activityKey}" data-resource="${card.resource}" data-duration="${card.duration}">
        ${escapeHTML(t("Book this session"))} ${icon("arrow-up-right")}
      </button>
    </article>
  `).join("");
}

function renderActivityPicker() {
  $("#activity-picker").innerHTML = Object.entries(ACTIVITIES).map(([key, activity]) => `
    <button class="activity-option${state.activity === key ? " active" : ""}" type="button" data-activity="${key}" aria-pressed="${state.activity === key}">
      ${icon(activity.icon)}
      <strong>${escapeHTML(t(activity.shortName))}</strong>
      <small>${escapeHTML(t(key === "football" ? "2 pitches" : key === "padel" ? "2 courts" : key === "ps5" ? "20 consoles" : "30 PCs"))}</small>
    </button>
  `).join("");
}

function populateResources() {
  const activity = getActivity();
  if (!getResource()) state.resourceId = activity.resources[0].id;
  $("#resource-label").textContent = t(activity.resourceLabel);
  $("#booking-resource").innerHTML = activity.resources.map(resource => `
    <option value="${resource.id}">${escapeHTML(t(resource.name))}${resource.detail ? ` · ${escapeHTML(t(resource.detail))}` : ""}</option>
  `).join("");
  $("#booking-resource").value = state.resourceId;
}

function populateDurations() {
  const activity = getActivity();
  if (!activity.durations.some(duration => duration.value === Number(state.duration))) {
    state.duration = activity.durations[0].value;
  }
  $("#booking-duration").innerHTML = activity.durations.map(duration => `
    <option value="${duration.value}">${escapeHTML(t(duration.label))}</option>
  `).join("");
  $("#booking-duration").value = String(state.duration);
}

function populateQuantities() {
  const activity = getActivity();
  const field = $("#quantity-field");
  field.hidden = !activity.quantity;
  if (!activity.quantity) {
    state.quantity = 1;
    return;
  }
  const resource = getResource();
  const maximum = Math.min(resource.capacity, activity.maxQuantity);
  state.quantity = Math.min(Math.max(1, state.quantity), maximum);
  $("#quantity-label").textContent = t(activity.quantityLabel);
  $("#booking-quantity").innerHTML = Array.from({ length: maximum }, (_, index) => {
    const value = index + 1;
    const label = state.activity === "pc"
      ? `${value} ${t(value === 1 ? "PC" : "PCs")}`
      : `${value} ${t(value === 1 ? "player" : "players")}`;
    return `<option value="${value}">${label}</option>`;
  }).join("");
  $("#booking-quantity").value = String(state.quantity);
}

function getRemainingCapacity(resourceId, date, start, duration) {
  const resource = getResource(state.activity, resourceId);
  const end = start + duration * 60;
  const used = getBookings().reduce((total, booking) => {
    if (booking.status === "cancelled" || booking.date !== date || booking.resourceId !== resourceId) return total;
    const bookingEnd = booking.start + booking.duration * 60;
    const overlaps = start < bookingEnd && end > booking.start;
    return overlaps ? total + Number(booking.quantity || 1) : total;
  }, 0);
  return resource.capacity - used;
}

function isPastSlot(date, start) {
  const today = toISODate(new Date());
  if (date < today) return true;
  if (date > today) return false;
  const now = new Date();
  return start <= now.getHours() * 60 + now.getMinutes();
}

function isSlotAvailable(date, start, duration = state.duration, resourceId = state.resourceId, quantity = state.quantity) {
  if (!date || start < OPEN_MINUTES || start + duration * 60 > CLOSE_MINUTES || isPastSlot(date, start)) return false;
  return getRemainingCapacity(resourceId, date, start, duration) >= quantity;
}

function renderTimeSlots() {
  const slotsContainer = $("#time-slots");
  if (!state.date) {
    slotsContainer.innerHTML = `<div class="slots-empty">${escapeHTML(t("Choose a date to see available times."))}</div>`;
    return;
  }

  if (state.start !== null && !isSlotAvailable(state.date, state.start)) state.start = null;
  const slots = [];
  for (let start = OPEN_MINUTES; start + state.duration * 60 <= CLOSE_MINUTES; start += 60) {
    const available = isSlotAvailable(state.date, start);
    slots.push(`
      <button class="time-slot${state.start === start ? " active" : ""}" type="button" data-start="${start}" ${available ? "" : "disabled"} aria-pressed="${state.start === start}" aria-label="${formatTime(start)}${available ? "" : `, ${t("unavailable")}`}">
        ${formatTime(start)}
      </button>
    `);
  }

  slotsContainer.innerHTML = slots.length ? slots.join("") : `<div class="slots-empty">${escapeHTML(t("No times fit this duration. Try a shorter session."))}</div>`;
}

function updateSummary() {
  const activity = getActivity();
  const resource = getResource();
  const pricing = calculatePricing();
  const quantityText = activity.quantity && state.quantity > 1
    ? ` · ${state.quantity} ${t(state.activity === "pc" ? "PCs" : "players")}`
    : "";

  $("#dialog-activity-title").textContent = t(activity.dialogName);
  $("#summary-title").textContent = t(activity.name);
  $("#summary-date").textContent = state.date ? formatDate(state.date) : t("Choose a date");
  $("#summary-time").textContent = state.start === null
    ? `${t("Choose a time · ")}${formatDuration(state.duration)}`
    : `${formatTime(state.start)} — ${formatTime(state.start + state.duration * 60)} · ${formatDuration(state.duration)}`;
  $("#summary-resource").textContent = `${t(resource.name)}${quantityText}`;
  $("#summary-subtotal").textContent = formatMoney(pricing.subtotal);
  $("#summary-total").textContent = formatMoney(pricing.total);
  $("#discount-row").hidden = pricing.discount === 0;
  $("#summary-discount").textContent = `−${formatMoney(pricing.discount)}`;
  $("#discount-row span").textContent = pricing.appliedOffer === "Automatic package deal"
    ? t("Package deal")
    : `${t("Discount")}${pricing.appliedOffer ? ` · ${t(pricing.appliedOffer)}` : ""}`;

  const confirmButton = $("#confirm-booking");
  confirmButton.disabled = state.start === null;
  confirmButton.innerHTML = state.start === null
    ? `${t("Select a time to continue")} ${icon("arrow-right")}`
    : `${t("Request booking · ")}${formatMoney(pricing.total)} ${icon("arrow-right")}`;
}

function resetPromoMessage() {
  const message = $("#promo-message");
  message.textContent = state.promoCode
    ? `${state.promoCode}${t(" is applied to this session.")}`
    : t("MARO10 for 10% off · EARLY20 for eligible pitches.");
  message.className = state.promoCode ? "success" : "";
  $("#promo-code").value = state.promoCode || $("#promo-code").value;
}

function setActivity(activityKey, options = {}) {
  if (!ACTIVITIES[activityKey]) return;
  state.activity = activityKey;
  state.resourceId = options.resourceId && getResource(activityKey, options.resourceId)
    ? options.resourceId
    : ACTIVITIES[activityKey].resources[0].id;
  state.duration = options.duration && ACTIVITIES[activityKey].durations.some(item => item.value === Number(options.duration))
    ? Number(options.duration)
    : ACTIVITIES[activityKey].durations[0].value;
  state.quantity = 1;
  state.start = null;
  state.promoCode = null;
  $("#promo-code").value = "";
  renderActivityPicker();
  populateResources();
  populateDurations();
  populateQuantities();
  resetPromoMessage();
  renderTimeSlots();
  updateSummary();
}

function openBooking(options = {}) {
  const today = toISODate(new Date());
  if (!state.date || state.date < today || state.date > addDays(today, MAX_BOOKING_DAYS)) state.date = today;
  $("#booking-date").value = state.date;
  $("#booking-date").min = today;
  $("#booking-date").max = addDays(today, MAX_BOOKING_DAYS);
  setActivity(options.activity || state.activity || "football", options);
  if (!bookingDialog.open) bookingDialog.showModal();
  syncBodyLock();
}

function syncBodyLock() {
  document.body.classList.toggle("modal-open", bookingDialog.open || successDialog.open);
}

function closeDialog(dialog) {
  if (dialog?.open) dialog.close();
  syncBodyLock();
}

function showToast(message) {
  const toast = $("#toast");
  $("span", toast).textContent = t(message);
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

async function copyText(text, successMessage) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const input = document.createElement("textarea");
      input.value = text;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    showToast(successMessage);
  } catch (error) {
    showToast("Could not copy automatically. Please copy it manually.");
  }
}

function bookingEndDate(booking) {
  const date = parseISODate(booking.date);
  date.setHours(0, 0, 0, 0);
  date.setMinutes(booking.start + booking.duration * 60);
  return date;
}

function makeICS(booking) {
  const start = parseISODate(booking.date);
  start.setHours(0, 0, 0, 0);
  start.setMinutes(booking.start);
  const end = bookingEndDate(booking);
  const formatICS = date => `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`;
  const clean = value => String(value).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Maro City//Booking//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${booking.reference}@marocity`,
    `DTSTAMP:${formatICS(new Date())}`,
    `DTSTART:${formatICS(start)}`,
    `DTEND:${formatICS(end)}`,
    `SUMMARY:${clean(`Maro City · ${booking.activityName}`)}`,
    `LOCATION:${clean(`Maro City · ${booking.resourceName}`)}`,
    `DESCRIPTION:${clean(`Booking ${booking.reference}. ${booking.durationLabel}. Total: ${formatMoney(booking.total)}. Pay at the venue.`)}`,
    "STATUS:TENTATIVE",
    "END:VEVENT",
    "END:VCALENDAR"
  ];
  return lines.join("\r\n");
}

function downloadCalendar(booking) {
  const blob = new Blob([makeICS(booking)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${booking.reference}-maro-city.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Calendar file downloaded.");
}

function whatsappLink(booking) {
  const message = [
    t("Hi Maro City! I'd like to confirm my booking request."),
    "",
    `${t("Reference")}: ${booking.reference}`,
    `${t("Experience")}: ${t(booking.activityName)}`,
    `${t("Your space")}: ${t(booking.resourceName)}`,
    `${t("Date")}: ${formatDate(booking.date)}`,
    `${t("Time")}: ${formatTime(booking.start)} — ${formatTime(booking.start + booking.duration * 60)}`,
    `${t("Duration")}: ${t(booking.durationLabel)}`,
    booking.quantity > 1 ? `${t("Players / stations")}: ${booking.quantity}` : "",
    `${t("Total")}: ${formatMoney(booking.total)}`,
    "",
    `${t("Name: ")}${booking.customerName}`,
    `${t("Phone: ")}${booking.customerPhone}`,
    booking.notes ? `${t("Note: ")}${booking.notes}` : "",
    "",
    t("Please confirm availability. Thank you!")
  ].filter(Boolean).join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function showSuccess(booking) {
  state.lastBooking = booking;
  $("#success-reference").childNodes[0].nodeValue = `${booking.reference} `;
  $("#success-summary").innerHTML = `
    <div><small>${escapeHTML(t("Experience"))}</small><strong>${escapeHTML(t(booking.activityName))}</strong></div>
    <div><small>${escapeHTML(t("Total"))}</small><strong>${formatMoney(booking.total)}</strong></div>
    <div><small>${escapeHTML(t("Date"))}</small><strong>${escapeHTML(formatDate(booking.date))}</strong></div>
    <div><small>${escapeHTML(t("Time"))}</small><strong>${formatTime(booking.start)} — ${formatTime(booking.start + booking.duration * 60)}</strong></div>
    <div><small>${escapeHTML(t("Your space"))}</small><strong>${escapeHTML(t(booking.resourceName))}</strong></div>
    <div><small>${escapeHTML(t("Players / stations"))}</small><strong>${booking.quantity}</strong></div>
  `;
  $("#whatsapp-confirm").href = whatsappLink(booking);
  closeDialog(bookingDialog);
  successDialog.showModal();
  syncBodyLock();
}

function updateBookingCount() {
  const now = new Date();
  const upcoming = getBookings().filter(booking => booking.status !== "cancelled" && bookingEndDate(booking) >= now);
  $("#booking-count").textContent = String(upcoming.length);
}

function emptyBookingsMarkup(title, text) {
  return `<div class="bookings-empty"><span>${icon("calendar")}</span><h3>${escapeHTML(t(title))}</h3><p>${escapeHTML(t(text))}</p><button class="text-link" type="button" data-open-booking>${escapeHTML(t("Book a session"))} ${icon("arrow-right")}</button></div>`;
}

function renderBookings() {
  const list = $("#bookings-list");
  if (!lookupPhone) {
    list.innerHTML = emptyBookingsMarkup("Ready when you are", "Your upcoming Maro City sessions will appear here.");
    return;
  }

  const bookings = getBookings()
    .filter(booking => normalizePhone(booking.customerPhone) === lookupPhone && booking.status !== "cancelled")
    .sort((a, b) => a.date.localeCompare(b.date) || a.start - b.start);

  if (!bookings.length) {
    list.innerHTML = emptyBookingsMarkup("No bookings found", "We couldn't find a session for that number on this device.");
    return;
  }

  list.innerHTML = bookings.map(booking => {
    const past = bookingEndDate(booking) < new Date();
    const activity = ACTIVITIES[booking.activity];
    return `
      <article class="saved-booking">
        <div class="saved-booking__top">
          <div class="saved-booking__activity">
            <span class="saved-booking__icon">${icon(activity?.icon || "calendar")}</span>
            <div><h4>${escapeHTML(t(booking.activityName))}</h4><span class="saved-booking__reference">${escapeHTML(booking.reference)}</span></div>
          </div>
          <span class="saved-booking__status">${escapeHTML(t(past ? "Session passed" : "Pending confirmation"))}</span>
        </div>
        <div class="saved-booking__meta">
          <span>${icon("calendar")}${escapeHTML(formatDate(booking.date))}</span>
          <span>${icon("clock")}${formatTime(booking.start)} — ${formatTime(booking.start + booking.duration * 60)}</span>
          <span>${icon("pin")}${escapeHTML(t(booking.resourceName))}</span>
          <span>${icon("users")}${booking.quantity} ${escapeHTML(t(booking.quantity === 1 ? "player / station" : "players / stations"))}</span>
        </div>
        <div class="saved-booking__footer">
          <span class="saved-booking__price">${formatMoney(booking.total)}</span>
          <div class="saved-booking__actions">
            <button type="button" data-calendar="${escapeHTML(booking.reference)}">${escapeHTML(t("Add to calendar"))}</button>
            ${past ? "" : `<button class="cancel-booking" type="button" data-cancel="${escapeHTML(booking.reference)}">${escapeHTML(t("Cancel"))}</button>`}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* Pricing and navigation */
$$(".pricing-tab").forEach(tab => tab.addEventListener("click", () => renderPricing(tab.dataset.pricing)));
$$("[data-select-pricing]").forEach(link => link.addEventListener("click", () => renderPricing(link.dataset.selectPricing)));
renderPricing("football");

const menuToggle = $(".menu-toggle");
const mainNav = $("#main-nav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", t(open ? "Close menu" : "Open menu"));
  $("use", menuToggle).setAttribute("href", open ? "#icon-x" : "#icon-menu");
});
mainNav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", t("Open menu"));
    $("use", menuToggle).setAttribute("href", "#icon-menu");
  }
});
window.addEventListener("scroll", () => $("#site-header").classList.toggle("scrolled", window.scrollY > 20), { passive: true });

/* Global actions */
document.addEventListener("click", event => {
  const bookingTrigger = event.target.closest("[data-book-activity]");
  if (bookingTrigger) {
    openBooking({
      activity: bookingTrigger.dataset.bookActivity,
      resourceId: bookingTrigger.dataset.resource,
      duration: bookingTrigger.dataset.duration ? Number(bookingTrigger.dataset.duration) : undefined
    });
    return;
  }

  const openTrigger = event.target.closest("[data-open-booking]");
  if (openTrigger) {
    openBooking();
    return;
  }

  const copyTrigger = event.target.closest("[data-copy-code]");
  if (copyTrigger) {
    copyText(copyTrigger.dataset.copyCode, `${copyTrigger.dataset.copyCode} ${t("copied. Use it in your booking.")}`);
  }
});

$("#activity-picker").addEventListener("click", event => {
  const button = event.target.closest("[data-activity]");
  if (button && button.dataset.activity !== state.activity) setActivity(button.dataset.activity);
});

$("#booking-date").addEventListener("change", event => {
  state.date = event.target.value;
  state.start = null;
  if (state.promoCode === "EARLY20" && !isEarlyPromoEligible()) {
    state.promoCode = null;
    $("#promo-message").textContent = t("EARLY20 was removed because this date is not eligible.");
    $("#promo-message").className = "error";
  }
  renderTimeSlots();
  updateSummary();
});

$("#booking-resource").addEventListener("change", event => {
  state.resourceId = event.target.value;
  state.start = null;
  populateQuantities();
  renderTimeSlots();
  updateSummary();
});

$("#booking-duration").addEventListener("change", event => {
  state.duration = Number(event.target.value);
  state.start = null;
  renderTimeSlots();
  updateSummary();
});

$("#booking-quantity").addEventListener("change", event => {
  state.quantity = Number(event.target.value);
  state.start = null;
  renderTimeSlots();
  updateSummary();
});

$("#time-slots").addEventListener("click", event => {
  const button = event.target.closest("[data-start]");
  if (!button || button.disabled) return;
  state.start = Number(button.dataset.start);
  renderTimeSlots();
  updateSummary();
  if (state.promoCode === "EARLY20" && !isEarlyPromoEligible()) {
    state.promoCode = null;
    $("#promo-message").textContent = t("EARLY20 was removed because this time is not eligible.");
    $("#promo-message").className = "error";
  }
});

$("#apply-promo").addEventListener("click", () => {
  const result = validatePromo($("#promo-code").value);
  const message = $("#promo-message");
  if (!result.valid) {
    state.promoCode = null;
    message.textContent = result.message;
    message.className = "error";
  } else {
    state.promoCode = result.code;
    $("#promo-code").value = result.code;
    message.textContent = result.message;
    message.className = "success";
  }
  updateSummary();
});

$("#promo-code").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    $("#apply-promo").click();
  }
});

bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  if (state.start === null) return;
  if (!isSlotAvailable(state.date, state.start)) {
    showToast("That time has just become unavailable. Please choose another.");
    state.start = null;
    renderTimeSlots();
    updateSummary();
    return;
  }

  const activity = getActivity();
  const resource = getResource();
  const pricing = calculatePricing();
  const durationOption = activity.durations.find(item => item.value === Number(state.duration));
  const booking = {
    id: globalThis.crypto?.randomUUID?.() || `booking-${Date.now()}`,
    reference: createReference(),
    activity: state.activity,
    activityName: activity.name,
    resourceId: resource.id,
    resourceName: resource.name,
    date: state.date,
    start: state.start,
    duration: Number(state.duration),
    durationLabel: durationOption.label,
    quantity: activity.quantity ? state.quantity : 1,
    customerName: $("#customer-name").value.trim(),
    customerPhone: $("#customer-phone").value.trim(),
    notes: $("#booking-notes").value.trim(),
    subtotal: pricing.subtotal,
    discount: pricing.discount,
    total: pricing.total,
    promoCode: pricing.appliedOffer,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  const bookings = getBookings();
  bookings.push(booking);
  if (!saveBookings(bookings)) return;
  updateBookingCount();
  lookupPhone = normalizePhone(booking.customerPhone);
  $("#lookup-phone").value = booking.customerPhone;
  renderBookings();
  showSuccess(booking);
});

/* Dialog controls */
$$("[data-close-dialog]").forEach(button => button.addEventListener("click", () => {
  closeDialog(document.getElementById(button.dataset.closeDialog));
}));

[bookingDialog, successDialog].forEach(dialog => {
  dialog.addEventListener("close", syncBodyLock);
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeDialog(dialog);
  });
});

$("#success-reference").addEventListener("click", () => {
  if (state.lastBooking) copyText(state.lastBooking.reference, "Booking reference copied.");
});
$("#success-calendar").addEventListener("click", () => {
  if (state.lastBooking) downloadCalendar(state.lastBooking);
});
$("#success-view-bookings").addEventListener("click", () => {
  closeDialog(successDialog);
  if (state.lastBooking) {
    lookupPhone = normalizePhone(state.lastBooking.customerPhone);
    $("#lookup-phone").value = state.lastBooking.customerPhone;
    renderBookings();
  }
  $("#my-bookings").scrollIntoView({ behavior: "smooth" });
});

/* Saved bookings */
$("#booking-lookup").addEventListener("submit", event => {
  event.preventDefault();
  lookupPhone = normalizePhone($("#lookup-phone").value);
  renderBookings();
});

$("#bookings-list").addEventListener("click", event => {
  const calendarButton = event.target.closest("[data-calendar]");
  if (calendarButton) {
    const booking = getBookings().find(item => item.reference === calendarButton.dataset.calendar);
    if (booking) downloadCalendar(booking);
    return;
  }

  const cancelButton = event.target.closest("[data-cancel]");
  if (cancelButton) {
    const reference = cancelButton.dataset.cancel;
    if (!window.confirm(`${t("Cancel booking ")}${reference}${t("? This will release the reserved time.")}`)) return;
    const bookings = getBookings();
    const booking = bookings.find(item => item.reference === reference);
    if (booking) booking.status = "cancelled";
    saveBookings(bookings);
    updateBookingCount();
    renderBookings();
    renderTimeSlots();
    showToast("Booking cancelled and time released.");
  }
});

$("#language-toggle").addEventListener("click", () => {
  applyLanguage(currentLanguage === "en" ? "ar" : "en");
});

/* Reveal animations */
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.09, rootMargin: "0px 0px -35px" });
  $$(".reveal").forEach(element => observer.observe(element));
} else {
  $$(".reveal").forEach(element => element.classList.add("visible"));
}

$("#current-year").textContent = String(new Date().getFullYear());
setActivity("football");
applyLanguage(currentLanguage);
updateBookingCount();