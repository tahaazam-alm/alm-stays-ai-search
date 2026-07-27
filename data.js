// Static content for the prototype. Swap/extend this data to reshape the app —
// nothing in app.js is hardcoded to a specific hotel.

const STRINGS = {
  en: {
    dir: "ltr",
    appName: "almosafer",
    tagline: "Discover the finest hotels in Dubai",
    appearanceLabel: "Appearance",
    light: "Light",
    dark: "Dark",
    chooseLanguage: "Choose your language",
    english: "English",
    englishSub: "Left to right",
    arabic: "العربية",
    arabicSub: "من اليمين إلى اليسار",
    guests: "Guests",
    filters: "Filters",
    sort: "Sort",
    popularLocations: "Popular locations",
    perNights: (n) => `Total for ${n} Nights`,
    basedOnReviews: (n) => `Based on ${n} reviews`,
    reviewsCount: (n) => `(${n >= 1000 ? "1,000+" : n})`,
    seeAllReviews: "See all reviews",
    askAiTitle: "Ask AI about this stay",
    askAiSub: "Reviews, location, amenities & rooms",
    location: "Location",
    cleanliness: "Cleanliness",
    service: "Service",
    recentReviews: "Recent reviews",
    landmarksHeading: "Landmarks around your hotel",
    availableRooms: "Available rooms",
    propertyDetails: "Property details",
    exploreDates: "Explore other dates for your trip",
    yourDates: "Your dates",
    bestPrice: (save) => `Best price · Save ${save}`,
    higher: "higher",
    priceNote: "Actual prices for suggested dates may vary.",
    breakfastIncluded: "Breakfast included",
    freeCancellation: "Free cancellation",
    withView: "With view",
    viewRoomDetails: "View room details",
    showOptions: "Show options",
    hideOptions: "Hide options",
    select: "Select",
    selected: "Selected",
    startingFrom: "Starting from",
    viewRooms: "View rooms",
    photos: "Photos",
    galleryTabs: { property: "Property", rooms: "Rooms", spa: "Spa & Wellness", gym: "Gym & Fitness", food: "Food & Drinks" },
    chatTitle: "Almosafer AI",
    chatHeading: (name) => `Ask anything about ${name}`,
    nowViewing: "Now viewing",
    chatPlaceholder: (name) => `Ask anything about ${name}…`,
    // Reads into the cards below it, so it stays a fragment with no full stop.
    // Note for analysis: this phrasing invites tapping, so tap-vs-type rates are
    // not neutral evidence — it replaced a flatter "Suggested" by product choice.
    quickHeading: "Start by asking about",
    // `short` is what the compact starter card shows — the card is one line of
    // ~16 characters, so it cannot carry the label + title pair.
    quickReviews: { label: "Ask about", title: "Guest Reviews", short: "Guest reviews" },
    quickLocation: { label: "Explore", title: "Location & Nearby", short: "Location & nearby" },
    quickAmenities: { label: "Ask about", title: "Amenities & Services", short: "Amenities" },
    fabTip: "Ask AI what you are looking for",
    quickMuslim: { label: "Ask about", title: "Muslim friendly", short: "Muslim friendly" },
    quickBook: { label: "Instantly book your", title: "Room", short: "Rooms & prices" },
    endTitle: "This is the end of the prototype",
    endBody: "Thanks for trying the Almosafer AI chat. Booking isn't wired up — this is where a real reservation would be confirmed.",
    endBackToChat: "Back to chat",
    endRestart: "Restart prototype",
    toastNoBooking: "This prototype doesn't wire up real bookings yet — hook up your backend here.",
    toastFavAdded: (name) => `Added ${name} to favorites`,
    toastFavRemoved: (name) => `Removed ${name} from favorites`,
    toastShare: "Share sheet would open here",
    sheetFilters: "Filters",
    sheetSort: "Sort by",
    sheetLocations: "Popular locations",
    sortOptions: ["Recommended", "Price: Low to High", "Price: High to Low", "Guest rating"],
    filterOptions: ["Breakfast included", "Free cancellation", "5-star only", "Pool", "Sea view"],
    locationOptions: ["Downtown Dubai", "Dubai Marina", "Palm Jumeirah", "Business Bay", "Za'abeel"],
    adults: "adults",
    size: "Size",
    starHotel: (n) => `${n} Star Hotel`,
    noFavorites: "No favorites yet — tap the heart on a hotel to save it.",
    readMore: "Read more",
    showLess: "Show less",
  },
  ar: {
    dir: "rtl",
    appName: "almosafer",
    tagline: "اكتشف أفضل الفنادق في دبي",
    appearanceLabel: "المظهر",
    light: "فاتح",
    dark: "داكن",
    chooseLanguage: "اختر لغتك",
    english: "English",
    englishSub: "من اليسار إلى اليمين",
    arabic: "العربية",
    arabicSub: "من اليمين إلى اليسار",
    guests: "ضيوف",
    filters: "تصفية",
    sort: "ترتيب",
    popularLocations: "مناطق شهيرة",
    perNights: (n) => `الإجمالي لـ ${n} ليالٍ`,
    basedOnReviews: (n) => `بناءً على ${n} تقييم`,
    reviewsCount: (n) => `(${n >= 1000 ? "+1,000" : n})`,
    seeAllReviews: "عرض كل التقييمات",
    askAiTitle: "اسأل الذكاء الاصطناعي عن هذه الإقامة",
    askAiSub: "التقييمات، الموقع، المرافق والغرف",
    location: "الموقع",
    cleanliness: "النظافة",
    service: "الخدمة",
    recentReviews: "أحدث التقييمات",
    landmarksHeading: "معالم بالقرب من فندقك",
    availableRooms: "الغرف المتاحة",
    propertyDetails: "تفاصيل العقار",
    exploreDates: "استكشف تواريخ أخرى لرحلتك",
    yourDates: "تواريخك",
    bestPrice: (save) => `أفضل سعر · وفّر ${save}`,
    higher: "أعلى",
    priceNote: "قد تختلف الأسعار الفعلية للتواريخ المقترحة.",
    breakfastIncluded: "شامل الإفطار",
    freeCancellation: "إلغاء مجاني",
    withView: "بإطلالة",
    viewRoomDetails: "عرض تفاصيل الغرفة",
    showOptions: "إظهار الخيارات",
    hideOptions: "إخفاء الخيارات",
    select: "اختيار",
    selected: "تم الاختيار",
    startingFrom: "يبدأ من",
    viewRooms: "عرض الغرف",
    photos: "الصور",
    galleryTabs: { property: "العقار", rooms: "الغرف", spa: "المنتجع الصحي", gym: "اللياقة البدنية", food: "المطاعم والمشروبات" },
    chatTitle: "Almosafer AI",
    chatHeading: (name) => `اسأل أي شيء عن ${name}`,
    nowViewing: "تستعرض الآن",
    chatPlaceholder: (name) => `اسأل أي شيء عن ${name}…`,
    quickHeading: "ابدأ بالسؤال عن",
    quickReviews: { label: "اسأل عن", title: "تقييمات الضيوف", short: "تقييمات الضيوف" },
    quickLocation: { label: "استكشف", title: "الموقع والمحيط", short: "الموقع والمحيط" },
    quickAmenities: { label: "اسأل عن", title: "المرافق والخدمات", short: "المرافق" },
    fabTip: "اسأل الذكاء الاصطناعي عمّا تبحث عنه",
    quickMuslim: { label: "اسأل عن", title: "ملائم للمسلمين", short: "ملائم للمسلمين" },
    quickBook: { label: "احجز فوراً", title: "غرفتك", short: "الغرف والأسعار" },
    endTitle: "هذه نهاية النموذج التجريبي",
    endBody: "شكراً لتجربتك محادثة الذكاء الاصطناعي من المسافر. الحجز غير مُفعَّل — هنا سيتم تأكيد الحجز الفعلي.",
    endBackToChat: "العودة للمحادثة",
    endRestart: "إعادة تشغيل النموذج",
    toastNoBooking: "لم يتم ربط الحجز الفعلي في هذا النموذج بعد — اربط الخادم الخاص بك هنا.",
    toastFavAdded: (name) => `تمت إضافة ${name} إلى المفضلة`,
    toastFavRemoved: (name) => `تمت إزالة ${name} من المفضلة`,
    toastShare: "ستفتح قائمة المشاركة هنا",
    sheetFilters: "تصفية",
    sheetSort: "ترتيب حسب",
    sheetLocations: "مناطق شهيرة",
    sortOptions: ["موصى به", "السعر: من الأقل للأعلى", "السعر: من الأعلى للأقل", "تقييم الضيوف"],
    filterOptions: ["شامل الإفطار", "إلغاء مجاني", "5 نجوم فقط", "مسبح", "إطلالة بحرية"],
    locationOptions: ["وسط مدينة دبي", "مرسى دبي", "نخلة جميرا", "الخليج التجاري", "زعبيل"],
    adults: "بالغين",
    size: "المساحة",
    starHotel: (n) => `فندق ${n} نجوم`,
    noFavorites: "لا توجد مفضلات بعد — اضغط على القلب في أي فندق لحفظه.",
    readMore: "قراءة المزيد",
    showLess: "عرض أقل",
  },
};

const HOTELS = [
  {
    id: "zaabeel",
    name: { en: "One&Only One Za'abeel", ar: "ون آند أونلي زعبيل" },
    stars: 5,
    area: { en: "Za'abeel", ar: "زعبيل" },
    address: { en: "Za'abeel Road, Al Kifaf, Dubai", ar: "طريق زعبيل، الكفاف، دبي" },
    lat: 25.2285,
    lng: 55.2965,
    price: 1500,
    nights: 2,
    rating: 9.4,
    ratingWord: { en: "Exceptional", ar: "استثنائي" },
    reviewCount: 1000,
    basedOn: 189,
    quote: { en: "World-class dining and exceptional service", ar: "تجربة طعام عالمية وخدمة استثنائية" },
    photoCount: 100,
    hero: "assets/zaabeel-hero.webp",
    thumbs: ["assets/zaabeel-room-1.webp", "assets/zaabeel-property-2.webp"],
    ratingBreakdown: { location: 9.5, cleanliness: 9.6, service: 9.4 },
    reviews: [
      { score: 10, text: { en: "The accommodations and amenities are exceptional, with breathtaking decor and views. My room was spacious and comfortable, the staff incredibly attentive, and the on-site dining was excellent. Highly recommend for a memorable stay.", ar: "المرافق والخدمات استثنائية، مع تصميم داخلي وإطلالات خلابة. كانت غرفتي واسعة ومريحة، والطاقم متعاون جداً، والمطاعم ممتازة. أنصح بشدة بإقامة لا تُنسى." }, author: "Mohammed I", date: { en: "Feb 2025", ar: "فبراير 2025" }, topics: ["room", "service", "dining"] },
      { score: 10, text: { en: "Can't think of anything that would make the stay better — amazing service and a gorgeous property.", ar: "لا أستطيع التفكير في أي شيء يمكن أن يجعل الإقامة أفضل — خدمة رائعة وعقار فاخر." }, author: "Kamlesan", date: { en: "Feb 2025", ar: "فبراير 2025" }, topics: ["service"] },
      { score: 10, text: { en: "A new, hyper high-end city resort in Dubai. The unique, spacious suites, amazing service, and great location make it easy to recommend. Well done!", ar: "منتجع مدينة جديد وفاخر جداً في دبي. الأجنحة الفريدة والواسعة، والخدمة الرائعة، والموقع المميز تجعله سهل التوصية به." }, author: "markos", date: { en: "Dec 2024", ar: "ديسمبر 2024" }, topics: ["room", "service", "location"] },
      { score: 10, text: { en: "A very beautiful hotel with excellent service.", ar: "فندق جميل جداً بخدمة ممتازة." }, author: "Faisal", date: { en: "Nov 2024", ar: "نوفمبر 2024" }, topics: ["service"] },
      { score: 8, text: { en: "New property, very nice. The rooms are high-tech with elegant decor and the staff are very friendly. The only downside is that it still needs some maintenance.", ar: "عقار جديد وجميل جداً. الغرف عالية التقنية بتصميم أنيق والطاقم ودود جداً. العيب الوحيد أنه لا يزال بحاجة لبعض الصيانة." }, author: "Anisuzzaman", date: { en: "Oct 2024", ar: "أكتوبر 2024" }, topics: ["room", "cleanliness"] },
      { score: 10, text: { en: "Amazing property, high-end all the way — from the bedding and room amenities to the restaurants, infinity pool, and location. You'll be sad to leave.", ar: "عقار مذهل وفاخر من كل النواحي — من الفراش ومرافق الغرفة إلى المطاعم والمسبح اللانهائي والموقع. ستحزن عند المغادرة." }, author: "Antonio", date: { en: "Jul 2024", ar: "يوليو 2024" }, topics: ["room", "dining", "pool", "location"] },
      { score: 9, text: { en: "Housekeeping was spotless every single day, and the bathroom fittings still feel brand new.", ar: "التدبير المنزلي كان نظيفاً تماماً كل يوم، وتجهيزات الحمام لا تزال تبدو جديدة." }, author: "Reem A", date: { en: "May 2025", ar: "مايو 2025" }, topics: ["cleanliness"] },
      { score: 9, text: { en: "Quiet, business-appropriate atmosphere in the lobby and lounges — good for a work trip, not a party crowd.", ar: "أجواء هادئة ومناسبة للأعمال في اللوبي والصالات — جيدة لرحلة عمل وليست لحشد صاخب." }, author: "Yousef B", date: { en: "Mar 2025", ar: "مارس 2025" }, topics: ["vibe", "business"] },
      // Verbatim guest quotes from the hotel's real Booking.com review list.
      { score: 10, text: { en: "For me the best hotel in Dubai. Perfect location. Great venue with many restaurants. Incredible breakfast. Professional fitness.", ar: "بالنسبة لي أفضل فندق في دبي. موقع مثالي. مكان رائع بمطاعم عديدة. إفطار لا يُصدق. نادٍ رياضي احترافي." }, author: "Vladimir", date: { en: "Germany", ar: "ألمانيا" }, topics: ["location", "dining"] },
      { score: 9, text: { en: "The location is convenient, breakfast had good choices, helpful staff and fast services.", ar: "الموقع مريح، والإفطار به خيارات جيدة، وطاقم متعاون وخدمات سريعة." }, author: "Giedrius", date: { en: "Lithuania", ar: "ليتوانيا" }, topics: ["location", "service"] },
      { score: 10, text: { en: "Amazing designs and view. Nice spa, gym, pool. New, clean, stylish.", ar: "تصاميم وإطلالات مذهلة. سبا ونادٍ رياضي ومسبح رائع. جديد ونظيف وأنيق." }, author: "Lesia", date: { en: "United Arab Emirates", ar: "الإمارات" }, topics: ["location", "pool", "cleanliness"] },
      { score: 9, text: { en: "It's very clean and comfortable. Perfect for a staycation.", ar: "نظيف ومريح جداً. مثالي للإقامة القصيرة." }, author: "Mariana", date: { en: "Colombia", ar: "كولومبيا" }, topics: ["location", "cleanliness"] },
    ],
    // "Hotel surroundings" as listed on the hotel's real Booking.com page
    // (checked 2026-07-25), nearest first. Note DXB is 8 km per the listing —
    // the earlier placeholder said 12 km.
    // Order matters: the grid flows top-then-bottom down each column and only
    // the first column-pair is in view, so the four highest-value landmarks
    // (both icons + both transport links) lead, and the rest scroll in.
    landmarks: [
      { tag: { en: "Popular", ar: "شائع" }, name: { en: "Dubai Frame", ar: "دبي فريم" }, dist: "0.8 km", lat: 25.2352, lng: 55.3006, photo: "assets/landmark-dubai-frame.jpg" },
      { tag: { en: "Popular", ar: "شائع" }, name: { en: "Burj Khalifa", ar: "برج خليفة" }, dist: "4.7 km", lat: 25.1972, lng: 55.2744, photo: "assets/landmark-burj-khalifa.jpg" },
      { tag: { en: "Transport", ar: "مواصلات" }, name: { en: "World Trade Centre Metro", ar: "مترو مركز التجارة العالمي" }, dist: "1.1 km", lat: 25.2266, lng: 55.286 },
      { tag: { en: "Transport", ar: "مواصلات" }, name: { en: "Dubai Intl. Airport", ar: "مطار دبي الدولي" }, dist: "8 km", lat: 25.2532, lng: 55.3657 },
      { tag: { en: "Dining", ar: "مطاعم" }, name: { en: "Garden Cafe", ar: "غاردن كافيه" }, dist: "350 m", lat: 25.2288, lng: 55.2952 },
      { tag: { en: "Dining", ar: "مطاعم" }, name: { en: "The Hub", ar: "ذا هَب" }, dist: "400 m", lat: 25.2302, lng: 55.2938 },
      { tag: { en: "Beach", ar: "شاطئ" }, name: { en: "La Mer Beach", ar: "شاطئ لا مير" }, dist: "4.4 km", lat: 25.234, lng: 55.256 },
      { tag: { en: "Shopping", ar: "تسوق" }, name: { en: "Emaar Square", ar: "إعمار سكوير" }, dist: "4.6 km", lat: 25.196, lng: 55.279 },
    ],
    priceCalendar: [
      { label: { en: "10 Sep", ar: "١٠ سبتمبر" }, price: 1000, tag: "higher" },
      { label: { en: "Your dates", ar: "تواريخك" }, price: 750, tag: "selected" },
      { label: { en: "Best price", ar: "أفضل سعر" }, price: 600, tag: "best", save: 150, dateRange: { en: "13–19 Sep", ar: "١٣–١٩ سبتمبر" } },
      { label: { en: "16 Sep", ar: "١٦ سبتمبر" }, price: 700, tag: "cheaper", save: 50, dateRange: { en: "16–22 Sep", ar: "١٦–٢٢ سبتمبر" } },
    ],
    fees: { depositPerStay: 300, touristFeePerNight: 35 },
    // Record-grounded practical info (HANDOFF item 4) — rendered by the `kv`
    // widget. Values from the hotel's Booking.com policies section.
    policies: {
      checkIn: { en: "From 3:00 PM", ar: "من ٣:٠٠ مساءً" },
      checkOut: { en: "Until 12:00 PM", ar: "حتى ١٢:٠٠ ظهراً" },
      lateCheckIn: { en: "Not offered", ar: "غير متاح" },
      deposit: { en: "SAR 300 per stay", ar: "٣٠٠ ريال للإقامة" },
      pets: { en: "Not allowed", ar: "غير مسموح" },
      smoking: { en: "Non-smoking property", ar: "ممنوع التدخين" },
      id: { en: "Government ID at check-in", ar: "هوية رسمية عند الوصول" },
    },
    children: {
      under4: { en: "Stays free", ar: "مجاناً" },
      cot: { en: "On request", ar: "حسب الطلب" },
      extraBed: { en: "SAR 200 / night", ar: "٢٠٠ ريال / ليلة" },
    },
    payment: { en: ["Tabby (4 payments)", "Tamara", "mada", "Apple Pay"], ar: ["تابي (٤ دفعات)", "تمارا", "مدى", "أبل باي"] },
    diningOnSite: {
      en: ["Tapasake (Japanese-Peruvian)", "Netsu (modern Japanese)", "The Link lounge", "24h in-room dining"],
      ar: ["تاباساكي (ياباني-بيروفي)", "نيتسو (ياباني عصري)", "صالة ذا لينك", "خدمة الغرف ٢٤ ساعة"],
    },
    // Muslim-friendly answers assert ONLY what the record/reviews support —
    // no qibla field, no halal certification (HANDOFF items 7 + 15A).
    muslim: {
      halalOnSite: true,
      prayerRoomMentioned: false,
      alcohol: true,
      vibe: { en: "quiet, business-leaning atmosphere with a rooftop bar", ar: "أجواء هادئة تميل للأعمال مع بار على السطح" },
      familyRooms: true,
      mosque: { name: { en: "Al Kifaf mosque", ar: "مسجد الكفاف" }, dist: "1.2 km" },
    },
    // Property facilities as listed on this hotel's real Booking.com page
    // (checked 2026-07-25) — "most popular facilities" split into the photo-led
    // premium tier and the compact standard row.
    amenitiesPremium: [
      { icon: "waves", label: { en: "2 swimming pools", ar: "مسبحان" }, photo: "assets/zaabeel-property-4.webp", photos: ["assets/zaabeel-property-4.webp", "assets/zaabeel-property-3.webp"] },
      { icon: "sparkle", label: { en: "Spa & wellness centre", ar: "مركز سبا وعافية" }, photo: "assets/zaabeel-spa-1.webp", photos: ["assets/zaabeel-spa-1.webp", "assets/zaabeel-spa-2.webp", "assets/zaabeel-spa-3.webp"] },
      { icon: "utensilsCrossed", label: { en: "6 restaurants", ar: "٦ مطاعم" }, photo: "assets/zaabeel-food-1.webp", photos: ["assets/zaabeel-food-1.webp", "assets/zaabeel-food-2.webp", "assets/zaabeel-food-3.webp", "assets/zaabeel-food-4.webp"] },
      { icon: "martini", label: { en: "Bar", ar: "بار" }, photo: "assets/zaabeel-property-2.webp" },
    ],
    // Full facility list as shown on this hotel's own Amenities section
    // (checked 2026-07-27). `group` mirrors the categories used there, so a
    // grouped view can be built without re-deriving them. `kids: true` marks
    // the family-relevant ones — that flag is what a "good for kids?" answer
    // filters on, rather than guessing from labels.
    amenitiesStandard: [
      { icon: "utensils", label: { en: "Good breakfast", ar: "إفطار جيد" }, group: "dining" },
      { icon: "bell", label: { en: "Room service", ar: "خدمة الغرف" }, group: "dining" },
      { icon: "dumbbell", label: { en: "Gym/fitness centre", ar: "نادٍ رياضي" }, group: "wellness" },
      { icon: "users", label: { en: "Front desk", ar: "مكتب الاستقبال" }, group: "frontDesk" },
      { icon: "badgeCheck", label: { en: "Concierge", ar: "خدمة الكونسيرج" }, group: "frontDesk" },
      { icon: "bag", label: { en: "Luggage storage", ar: "حفظ الأمتعة" }, group: "frontDesk" },
      { icon: "car", label: { en: "Free parking", ar: "مواقف مجانية" }, group: "parking" },
      { icon: "checkCircle", label: { en: "Wheelchair accessible", ar: "مهيأ لذوي الاحتياجات" }, group: "accessibility" },
      { icon: "expand", label: { en: "Lifts", ar: "مصاعد" }, group: "general" },
      { icon: "ban", label: { en: "Non-smoking hotel", ar: "فندق لغير المدخنين" }, group: "general" },
      { icon: "sparkle", label: { en: "Garden", ar: "حديقة" }, group: "general" },
      { icon: "landmark", label: { en: "Ballroom", ar: "قاعة احتفالات" }, group: "general" },
      { icon: "calendar", label: { en: "Conference room", ar: "قاعة اجتماعات" }, group: "general" },
      { icon: "wifi", label: { en: "Free Wi-Fi", ar: "واي فاي مجاني" }, group: "general" },
      { icon: "coffee", label: { en: "Tea/coffee maker in all rooms", ar: "آلة شاي وقهوة في كل الغرف" }, group: "general" },
      { icon: "waves", label: { en: "Kids pool", ar: "مسبح للأطفال" }, group: "family", kids: true },
      { icon: "star", label: { en: "Children's activities", ar: "أنشطة للأطفال" }, group: "family", kids: true },
    ],
    faithFit: {
      evidence: [
        { author: "Yousef B", score: 9, text: { en: "Quiet, business-appropriate atmosphere in the lobby and lounges — good for a work trip, not a party crowd.", ar: "أجواء هادئة ومناسبة للأعمال في اللوبي والصالات — جيدة لرحلة عمل وليست لحشد صاخب." } },
        { author: "Mohammed I", score: 10, text: { en: "The on-site dining was excellent and the staff were incredibly attentive throughout our stay.", ar: "المطاعم كانت ممتازة والطاقم كان متعاوناً جداً طوال إقامتنا." } },
      ],
      here: [
        { en: "Multiple on-site restaurants, including options guests describe as halal-friendly Middle Eastern fare", ar: "عدة مطاعم داخل الفندق، منها خيارات وصفها الضيوف بأنها ملائمة للأطباق الشرق أوسطية الحلال" },
        { en: "Quiet, business-appropriate lobby and lounge atmosphere", ar: "أجواء هادئة ومناسبة للأعمال في اللوبي والصالات" },
        { en: "Spacious suites guests call well-suited to families needing extra room", ar: "أجنحة واسعة وصفها الضيوف بأنها مناسبة للعائلات التي تحتاج مساحة إضافية" },
      ],
      worth: [
        { en: "Rooftop lounge & bar is part of the property's social scene", ar: "صالة وبار السطح جزء من الأجواء الاجتماعية للفندق" },
        { en: "No dedicated prayer room mentioned in guest reviews — worth checking directly if that matters to your stay", ar: "لم يذكر الضيوف وجود غرفة صلاة مخصصة — يُفضّل التأكد مباشرة إن كان ذلك مهماً لإقامتك" },
      ],
    },
    // Room types, sizes, bed configs, meal plan and cancellation policies are
    // taken from this hotel's real Booking.com listing (checked 2026-07-25).
    // Booking quotes an 11-night stay, so prices here are that total ÷ 11 × the
    // prototype's 2 nights — keeps the relative pricing between room types true.
    // Photos stay on the project's existing local Za'abeel room images.
    rooms: [
      {
        name: { en: "Zaabeel Room King", ar: "غرفة زعبيل كينج" },
        view: { en: "City view", ar: "إطلالة على المدينة" },
        bed: { en: "1 extra-large double bed", ar: "سرير مزدوج كبير جداً" },
        size: 50,
        adults: 2,
        sleeps: 2,
        connecting: false,
        img: "assets/zaabeel-room-1.webp",
        rates: [
          { name: { en: "Partner offer · Pay in advance", ar: "عرض شريك · الدفع مقدماً" }, tags: { en: ["Good breakfast included", "Free cancellation before 8 Aug", "Pay in advance"], ar: ["يشمل إفطاراً جيداً", "إلغاء مجاني قبل ٨ أغسطس", "الدفع مقدماً"] }, pay: { en: "Pay Online", ar: "الدفع أونلاين" }, price: 2598 },
          { name: { en: "Flexible · with perks", ar: "مرن · مع مزايا" }, tags: { en: ["Good breakfast included", "20% off food & drink", "Free cancellation before 10 Aug", "No prepayment needed"], ar: ["يشمل إفطاراً جيداً", "خصم ٢٠٪ على الطعام والشراب", "إلغاء مجاني قبل ١٠ أغسطس", "لا حاجة للدفع المسبق"] }, pay: null, price: 2862 },
        ],
      },
      {
        name: { en: "Zaabeel Room Double Queen", ar: "غرفة زعبيل بسريرين كوين" },
        view: { en: "City view", ar: "إطلالة على المدينة" },
        bed: { en: "2 large double beds", ar: "سريران مزدوجان كبيران" },
        size: 59,
        adults: 2,
        sleeps: 4,
        connecting: true,
        img: "assets/zaabeel-room-2.webp",
        rates: [
          { name: { en: "Flexible · with perks", ar: "مرن · مع مزايا" }, tags: { en: ["Good breakfast included", "20% off food & drink", "Free cancellation before 10 Aug", "No prepayment needed"], ar: ["يشمل إفطاراً جيداً", "خصم ٢٠٪ على الطعام والشراب", "إلغاء مجاني قبل ١٠ أغسطس", "لا حاجة للدفع المسبق"] }, pay: null, price: 3168 },
        ],
      },
      {
        name: { en: "Za'abeel Room King · Burj Khalifa View", ar: "غرفة زعبيل كينج · إطلالة برج خليفة" },
        view: { en: "Burj Khalifa view", ar: "إطلالة على برج خليفة" },
        bed: { en: "1 extra-large double bed", ar: "سرير مزدوج كبير جداً" },
        size: 50,
        adults: 2,
        sleeps: 2,
        connecting: false,
        img: "assets/zaabeel-room-3.webp",
        rates: [
          { name: { en: "Flexible · with perks", ar: "مرن · مع مزايا" }, tags: { en: ["Good breakfast included", "20% off food & drink", "Free cancellation before 10 Aug", "No prepayment needed"], ar: ["يشمل إفطاراً جيداً", "خصم ٢٠٪ على الطعام والشراب", "إلغاء مجاني قبل ١٠ أغسطس", "لا حاجة للدفع المسبق"] }, pay: null, price: 3476 },
        ],
      },
      {
        name: { en: "Grand Zaabeel Room King", ar: "غرفة زعبيل الكبرى كينج" },
        view: { en: "City view", ar: "إطلالة على المدينة" },
        bed: { en: "1 extra-large double bed", ar: "سرير مزدوج كبير جداً" },
        size: 74,
        adults: 2,
        sleeps: 3,
        connecting: true,
        img: "assets/zaabeel-room-4.webp",
        rates: [
          { name: { en: "Flexible · with perks", ar: "مرن · مع مزايا" }, tags: { en: ["Good breakfast included", "20% off food & drink", "Free cancellation before 10 Aug", "No prepayment needed"], ar: ["يشمل إفطاراً جيداً", "خصم ٢٠٪ على الطعام والشراب", "إلغاء مجاني قبل ١٠ أغسطس", "لا حاجة للدفع المسبق"] }, pay: null, price: 4906 },
        ],
      },
      {
        name: { en: "Zaabeel Suite", ar: "جناح زعبيل" },
        view: { en: "Skyline view", ar: "إطلالة على الأفق" },
        bed: { en: "1 extra-large double bed", ar: "سرير مزدوج كبير جداً" },
        size: 105,
        adults: 2,
        sleeps: 4,
        connecting: true,
        img: "assets/zaabeel-room-5.webp",
        rates: [
          { name: { en: "Flexible · with perks", ar: "مرن · مع مزايا" }, tags: { en: ["Good breakfast included", "20% off food & drink", "Free cancellation before 10 Aug", "No prepayment needed"], ar: ["يشمل إفطاراً جيداً", "خصم ٢٠٪ على الطعام والشراب", "إلغاء مجاني قبل ١٠ أغسطس", "لا حاجة للدفع المسبق"] }, pay: null, price: 7768 },
        ],
      },
      {
        name: { en: "Urban Suite", ar: "الجناح الحضري" },
        view: { en: "Skyline view", ar: "إطلالة على الأفق" },
        bed: { en: "1 extra-large double bed", ar: "سرير مزدوج كبير جداً" },
        size: 120,
        adults: 2,
        sleeps: 4,
        connecting: true,
        img: "assets/zaabeel-property-4.webp",
        rates: [
          { name: { en: "Flexible · with perks", ar: "مرن · مع مزايا" }, tags: { en: ["Good breakfast included", "20% off food & drink", "Free cancellation before 10 Aug", "No prepayment needed"], ar: ["يشمل إفطاراً جيداً", "خصم ٢٠٪ على الطعام والشراب", "إلغاء مجاني قبل ١٠ أغسطس", "لا حاجة للدفع المسبق"] }, pay: null, price: 9404 },
        ],
      },
    ],
    roomAmenities: [
      { icon: "wifi", label: { en: "Free Wi-Fi", ar: "واي فاي مجاني" } },
      { icon: "coffee", label: { en: "Tea & coffee maker", ar: "آلة شاي وقهوة" } },
      { icon: "droplet", label: { en: "Bath", ar: "حوض استحمام" } },
      { icon: "sparkle", label: { en: "Minibar & safe", ar: "ميني بار وخزنة" } },
    ],
    gallery: {
      property: ["assets/zaabeel-hero.webp", "assets/zaabeel-property-2.webp", "assets/zaabeel-property-3.webp", "assets/zaabeel-property-4.webp"],
      rooms: ["assets/zaabeel-room-1.webp", "assets/zaabeel-room-2.webp", "assets/zaabeel-room-3.webp", "assets/zaabeel-room-4.webp", "assets/zaabeel-room-5.webp"],
      spa: ["assets/zaabeel-spa-1.webp", "assets/zaabeel-spa-2.webp", "assets/zaabeel-spa-3.webp"],
      gym: ["assets/zaabeel-gym-1.webp", "assets/zaabeel-gym-2.webp"],
      food: ["assets/zaabeel-food-1.webp", "assets/zaabeel-food-2.webp", "assets/zaabeel-food-3.webp", "assets/zaabeel-food-4.webp"],
    },
  },
  {
    id: "lana",
    name: { en: "The Lana – Dorchester Collection", ar: "ذا لانا - دورشيستر كوليكشن" },
    stars: 5,
    area: { en: "Downtown Dubai", ar: "وسط مدينة دبي" },
    address: { en: "Marasi Drive, Business Bay, Dubai", ar: "شارع مراسي، الخليج التجاري، دبي" },
    lat: 25.1857,
    lng: 55.2683,
    price: 1360,
    nights: 2,
    rating: 9.2,
    ratingWord: { en: "Exceptional", ar: "استثنائي" },
    reviewCount: 850,
    basedOn: 312,
    quote: { en: "Stunning views and flawless service on the water", ar: "إطلالات مذهلة وخدمة لا تشوبها شائبة على الماء" },
    photoCount: 80,
    hero: "assets/lana-hero.webp",
    thumbs: ["assets/lana-room-1.webp", "assets/lana-property-2.webp"],
    ratingBreakdown: { location: 9.6, cleanliness: 9.3, service: 9.1 },
    reviews: [
      { score: 9, text: { en: "Beautiful property right on the canal with incredible sunset views from the room.", ar: "عقار جميل على القناة مباشرة مع إطلالات غروب مذهلة من الغرفة." }, author: "Sara K", date: { en: "May 2025", ar: "مايو 2025" }, topics: ["location", "room"] },
      { score: 10, text: { en: "The rooftop pool alone is worth the stay. Staff remembered our names by day two.", ar: "المسبح على السطح وحده يستحق الإقامة. الطاقم تذكر أسماءنا من اليوم الثاني." }, author: "Daniel P", date: { en: "Apr 2025", ar: "أبريل 2025" }, topics: ["pool", "service"] },
      { score: 9, text: { en: "Room was spotless every day — housekeeping was thorough and quick.", ar: "الغرفة كانت نظيفة تماماً كل يوم — التدبير المنزلي كان دقيقاً وسريعاً." }, author: "Layla H", date: { en: "Feb 2025", ar: "فبراير 2025" }, topics: ["cleanliness"] },
      { score: 9, text: { en: "Staff went out of their way to arrange a late checkout for us without any fuss.", ar: "بذل الطاقم جهداً إضافياً لترتيب تسجيل مغادرة متأخر لنا دون أي تعقيد." }, author: "Faisal A", date: { en: "Jan 2025", ar: "يناير 2025" }, topics: ["service"] },
    ],
    landmarks: [
      { tag: { en: "Popular", ar: "شائع" }, name: { en: "Burj Khalifa", ar: "برج خليفة" }, dist: "2.1 km", lat: 25.1972, lng: 55.2744, photo: "assets/landmark-burj-khalifa.jpg" },
      { tag: { en: "Shopping", ar: "تسوق" }, name: { en: "Dubai Mall", ar: "دبي مول" }, dist: "2.5 km", lat: 25.1975, lng: 55.2796 },
      { tag: { en: "Transport", ar: "مواصلات" }, name: { en: "DXB Airport", ar: "مطار دبي" }, dist: "14 km", lat: 25.2532, lng: 55.3657 },
    ],
    priceCalendar: [
      { label: { en: "10 Sep", ar: "١٠ سبتمبر" }, price: 820, tag: "higher" },
      { label: { en: "Your dates", ar: "تواريخك" }, price: 680, tag: "selected" },
      { label: { en: "Best price", ar: "أفضل سعر" }, price: 590, tag: "best", save: 90, dateRange: { en: "12–14 Sep", ar: "١٢–١٤ سبتمبر" } },
      { label: { en: "18 Sep", ar: "١٨ سبتمبر" }, price: 640, tag: "cheaper", save: 40, dateRange: { en: "18–20 Sep", ar: "١٨–٢٠ سبتمبر" } },
    ],
    fees: { depositPerStay: 250, touristFeePerNight: 30 },
    policies: {
      checkIn: { en: "From 3:00 PM", ar: "من ٣:٠٠ مساءً" },
      checkOut: { en: "Until 12:00 PM", ar: "حتى ١٢:٠٠ ظهراً" },
      lateCheckIn: { en: "On request", ar: "حسب الطلب" },
      deposit: { en: "SAR 250 per stay", ar: "٢٥٠ ريال للإقامة" },
      pets: { en: "Not allowed", ar: "غير مسموح" },
      smoking: { en: "Non-smoking property", ar: "ممنوع التدخين" },
      id: { en: "Government ID at check-in", ar: "هوية رسمية عند الوصول" },
    },
    children: {
      under4: { en: "Stays free", ar: "مجاناً" },
      cot: { en: "On request", ar: "حسب الطلب" },
      extraBed: { en: "SAR 180 / night", ar: "١٨٠ ريال / ليلة" },
    },
    payment: { en: ["Tabby (4 payments)", "Tamara", "mada", "Apple Pay"], ar: ["تابي (٤ دفعات)", "تمارا", "مدى", "أبل باي"] },
    diningOnSite: {
      en: ["Riviera canal-front restaurant", "The Lana lounge", "24h in-room dining"],
      ar: ["مطعم ريفييرا على القناة", "صالة ذا لانا", "خدمة الغرف ٢٤ ساعة"],
    },
    muslim: {
      halalOnSite: true,
      prayerRoomMentioned: false,
      alcohol: true,
      vibe: { en: "social rooftop pool scene in the evenings", ar: "أجواء اجتماعية عند مسبح السطح مساءً" },
      familyRooms: true,
      mosque: { name: { en: "Business Bay mosque", ar: "مسجد الخليج التجاري" }, dist: "0.9 km" },
    },
    amenitiesPremium: [
      { icon: "waves", label: { en: "Rooftop infinity pool", ar: "مسبح لا نهائي على السطح" }, photo: "assets/lana-property-3.webp", photos: ["assets/lana-property-3.webp", "assets/lana-property-4.webp"] },
      { icon: "sparkle", label: { en: "Spa & wellness centre", ar: "مركز سبا وعافية" }, photo: "assets/lana-spa-1.webp", photos: ["assets/lana-spa-1.webp", "assets/lana-spa-2.webp", "assets/lana-spa-3.webp"] },
      { icon: "utensils", label: { en: "Canal-front dining venues", ar: "مطاعم مطلة على القناة" }, photo: "assets/lana-food-1.webp", photos: ["assets/lana-food-1.webp", "assets/lana-food-2.webp", "assets/lana-food-3.webp", "assets/lana-food-4.webp"] },
    ],
    amenitiesStandard: [
      { icon: "wifi", label: { en: "Free Wi-Fi", ar: "واي فاي مجاني" } },
      { icon: "dumbbell", label: { en: "Fitness centre", ar: "نادٍ رياضي" } },
      { icon: "car", label: { en: "Valet parking", ar: "خدمة صف السيارات" } },
      { icon: "bell", label: { en: "24h room service", ar: "خدمة الغرف على مدار الساعة" } },
    ],
    faithFit: {
      evidence: [
        { author: "Layla H", score: 9, text: { en: "Room was spotless every day — housekeeping was thorough and quick.", ar: "الغرفة كانت نظيفة تماماً كل يوم — التدبير المنزلي كان دقيقاً وسريعاً." } },
        { author: "Sara K", score: 9, text: { en: "Beautiful property right on the canal with incredible sunset views from the room.", ar: "عقار جميل على القناة مباشرة مع إطلالات غروب مذهلة من الغرفة." } },
      ],
      here: [
        { en: "Canal-front dining venues guests describe as calm and family-friendly in the evenings", ar: "مطاعم مطلة على القناة وصفها الضيوف بأنها هادئة وملائمة للعائلات مساءً" },
        { en: "Spotless, well-kept rooms guests repeatedly praise for cleanliness", ar: "غرف نظيفة تماماً ومُعتنى بها أشاد بها الضيوف مراراً لنظافتها" },
      ],
      worth: [
        { en: "Rooftop pool area gets social in the evenings — worth checking if a quieter poolside matters to you", ar: "منطقة المسبح على السطح تكون اجتماعية أكثر مساءً — يُفضّل التحقق إن كانت الهدوء عند المسبح مهماً لك" },
        { en: "No dedicated prayer room mentioned in guest reviews — worth checking directly if that matters to your stay", ar: "لم يذكر الضيوف وجود غرفة صلاة مخصصة — يُفضّل التأكد مباشرة إن كان ذلك مهماً لإقامتك" },
      ],
    },
    rooms: [
      { name: { en: "Lana Room", ar: "غرفة لانا" }, view: { en: "Canal view", ar: "إطلالة على القناة" }, size: 50, adults: 2, img: "assets/lana-room-1.webp", rates: [
        { name: { en: "Room Only", ar: "الغرفة فقط" }, tags: { en: ["Non-refundable"], ar: ["غير قابل للاسترداد"] }, pay: { en: "Pay Online", ar: "الدفع أونلاين" }, price: 3800 },
        { name: { en: "Bed & Breakfast", ar: "إفطار وإقامة" }, tags: { en: ["Free cancellation", "Breakfast included"], ar: ["إلغاء مجاني", "يشمل الإفطار"] }, pay: { en: "Pay Online", ar: "الدفع أونلاين" }, price: 4200 },
      ] },
      { name: { en: "Lana Suite", ar: "جناح لانا" }, view: { en: "Burj Khalifa view", ar: "إطلالة على برج خليفة" }, size: 85, adults: 2, img: "assets/lana-room-2.webp", rates: [
        { name: { en: "Room Only", ar: "الغرفة فقط" }, tags: { en: ["Free cancellation"], ar: ["إلغاء مجاني"] }, pay: { en: "Pay Online", ar: "الدفع أونلاين" }, price: 6100 },
      ] },
    ],
    gallery: {
      property: ["assets/lana-hero.webp", "assets/lana-property-2.webp", "assets/lana-property-3.webp", "assets/lana-property-4.webp"],
      rooms: ["assets/lana-room-1.webp", "assets/lana-room-2.webp", "assets/lana-room-3.webp", "assets/lana-room-4.webp", "assets/lana-room-5.webp"],
      spa: ["assets/lana-spa-1.webp", "assets/lana-spa-2.webp", "assets/lana-spa-3.webp"],
      // Only one gym shot exists for this property; lana-gym-1.webp was
      // referenced but never added, so the tab led with a broken image.
      gym: ["assets/lana-gym-2.webp"],
      food: ["assets/lana-food-1.webp", "assets/lana-food-2.webp", "assets/lana-food-3.webp", "assets/lana-food-4.webp"],
    },
  },
  {
    id: "atlantis",
    name: { en: "Atlantis The Royal", ar: "أتلانتس ذا رويال" },
    stars: 5,
    area: { en: "Palm Jumeirah", ar: "نخلة جميرا" },
    address: { en: "Crescent Road, Palm Jumeirah, Dubai", ar: "طريق كريسنت، نخلة جميرا، دبي" },
    lat: 25.1304,
    lng: 55.1173,
    price: 2100,
    nights: 2,
    rating: 9.5,
    ratingWord: { en: "Exceptional", ar: "استثنائي" },
    reviewCount: 2400,
    basedOn: 540,
    quote: { en: "Best pools and beach access on the Palm", ar: "أفضل المسابح والوصول للشاطئ في النخلة" },
    photoCount: 140,
    hero: "assets/atlantis-hero.webp",
    thumbs: ["assets/atlantis-room-1.webp", "assets/atlantis-property-2.webp"],
    ratingBreakdown: { location: 9.7, cleanliness: 9.5, service: 9.3 },
    reviews: [
      { score: 10, text: { en: "The pool complex is unreal — worth the trip on its own. Rooms are spacious and modern.", ar: "مجمع المسابح لا يُصدق — يستحق الرحلة وحده. الغرف واسعة وعصرية." }, author: "Huda M", date: { en: "Jun 2025", ar: "يونيو 2025" } },
      { score: 9, text: { en: "Private beach was clean and quiet, great for families.", ar: "الشاطئ الخاص كان نظيفاً وهادئاً، رائع للعائلات." }, author: "Chen L", date: { en: "Mar 2025", ar: "مارس 2025" } },
    ],
    landmarks: [
      { tag: { en: "Popular", ar: "شائع" }, name: { en: "The Pointe", ar: "ذا بوينت" }, dist: "1.0 km", lat: 25.1141, lng: 55.1385 },
      { tag: { en: "Beach", ar: "شاطئ" }, name: { en: "Palm Beach", ar: "شاطئ النخلة" }, dist: "0.2 km", lat: 25.1280, lng: 55.1190 },
      { tag: { en: "Transport", ar: "مواصلات" }, name: { en: "DXB Airport", ar: "مطار دبي" }, dist: "22 km", lat: 25.2532, lng: 55.3657 },
    ],
    priceCalendar: [
      { label: { en: "10 Sep", ar: "١٠ سبتمبر" }, price: 1350, tag: "higher" },
      { label: { en: "Your dates", ar: "تواريخك" }, price: 1050, tag: "selected" },
      { label: { en: "Best price", ar: "أفضل سعر" }, price: 900, tag: "best", save: 150 },
    ],
    rooms: [
      { name: { en: "Royal Deluxe Room", ar: "غرفة رويال ديلوكس" }, view: { en: "Sea view", ar: "إطلالة بحرية" }, size: 65, adults: 2, img: "assets/atlantis-room-1.webp", rates: [
        { name: { en: "Room Only", ar: "الغرفة فقط" }, tags: { en: ["Non-refundable"], ar: ["غير قابل للاسترداد"] }, pay: { en: "Pay Online", ar: "الدفع أونلاين" }, price: 5600 },
        { name: { en: "Bed & Breakfast", ar: "إفطار وإقامة" }, tags: { en: ["Free cancellation", "Breakfast included"], ar: ["إلغاء مجاني", "يشمل الإفطار"] }, pay: { en: "Pay Online", ar: "الدفع أونلاين" }, price: 6300 },
      ] },
    ],
    gallery: {
      property: ["assets/atlantis-hero.webp", "assets/atlantis-property-2.webp", "assets/atlantis-property-3.webp", "assets/atlantis-property-4.webp"],
      rooms: ["assets/atlantis-room-1.webp", "assets/atlantis-room-2.webp", "assets/atlantis-room-3.webp", "assets/atlantis-room-4.webp", "assets/atlantis-room-5.webp"],
      spa: ["assets/atlantis-spa-1.webp", "assets/atlantis-spa-2.webp"],
      gym: ["assets/atlantis-gym-1.webp", "assets/atlantis-gym-2.webp"],
      food: ["assets/atlantis-food-1.webp", "assets/atlantis-food-2.webp", "assets/atlantis-food-3.webp", "assets/atlantis-food-4.webp"],
    },
  },
  {
    id: "address",
    name: { en: "Address Sky View", ar: "أدرس سكاي فيو" },
    stars: 5,
    area: { en: "Downtown Dubai", ar: "وسط مدينة دبي" },
    address: { en: "Sheikh Zayed Road, Downtown Dubai", ar: "شارع الشيخ زايد، وسط مدينة دبي" },
    lat: 25.188,
    lng: 55.2711,
    price: 1180,
    nights: 2,
    rating: 9.0,
    ratingWord: { en: "Wonderful", ar: "رائع" },
    reviewCount: 640,
    basedOn: 201,
    quote: { en: "The infinity pool bridge view is unforgettable", ar: "إطلالة جسر المسبح اللانهائي لا تُنسى" },
    photoCount: 65,
    hero: "assets/address-hero.webp",
    thumbs: ["assets/address-room-1.webp", "assets/address-property-2.webp"],
    ratingBreakdown: { location: 9.4, cleanliness: 9.0, service: 8.8 },
    reviews: [
      { score: 9, text: { en: "Skywalk and infinity pool between the towers is a must-see, even if you're not staying.", ar: "الممر العلوي والمسبح اللانهائي بين البرجين لا يجب تفويتهما، حتى لو لم تكن مقيماً." }, author: "Omar T", date: { en: "Jan 2025", ar: "يناير 2025" } },
    ],
    landmarks: [
      { tag: { en: "Popular", ar: "شائع" }, name: { en: "Burj Khalifa", ar: "برج خليفة" }, dist: "1.2 km", lat: 25.1972, lng: 55.2744, photo: "assets/landmark-burj-khalifa.jpg" },
      { tag: { en: "Shopping", ar: "تسوق" }, name: { en: "Dubai Mall", ar: "دبي مول" }, dist: "1.5 km", lat: 25.1975, lng: 55.2796 },
    ],
    priceCalendar: [
      { label: { en: "10 Sep", ar: "١٠ سبتمبر" }, price: 720, tag: "higher" },
      { label: { en: "Your dates", ar: "تواريخك" }, price: 590, tag: "selected" },
      { label: { en: "Best price", ar: "أفضل سعر" }, price: 510, tag: "best", save: 80 },
    ],
    rooms: [
      { name: { en: "Sky View Room", ar: "غرفة سكاي فيو" }, view: { en: "Burj Khalifa view", ar: "إطلالة على برج خليفة" }, size: 48, adults: 2, img: "assets/address-room-1.webp", rates: [
        { name: { en: "Room Only", ar: "الغرفة فقط" }, tags: { en: ["Non-refundable"], ar: ["غير قابل للاسترداد"] }, pay: { en: "Pay Online", ar: "الدفع أونلاين" }, price: 3200 },
      ] },
    ],
    gallery: {
      property: ["assets/address-hero.webp", "assets/address-property-2.webp", "assets/address-property-3.webp", "assets/address-property-4.webp", "assets/address-property-5.webp"],
      rooms: ["assets/address-room-1.webp", "assets/address-room-2.webp", "assets/address-room-3.webp", "assets/address-room-4.webp", "assets/address-room-5.webp"],
      spa: ["assets/address-spa-1.webp", "assets/address-spa-2.webp"],
      gym: ["assets/address-gym-1.webp"],
      food: ["assets/address-food-1.webp"],
    },
  },
];
// ---------------------------------------------------------------------------
// Smart AI chat — scripted response engine.
// See BUILD-BRIEF.md for the contract and HANDOFF-CHANGES.md for this
// revision. Every reply is ONE object the front end can render blindly:
//   { intent, theme, kind, text, widget, source, chips, depth }
// `kind` in {"reviews","location","rooms","roomlist","amenities","muslim",
// "cheaper_dates","kv","soft_redirect", null}. `source`
// ("record"|"reviews"|"indicative"|"none") is grounding metadata for the
// moderator log ONLY — per product decision this build renders no visible
// grounding badge.
//
// Intents are defined ONCE, hotel-agnostically: each `answer(h, lang)` reads
// from the hotel record, so adding a hotel needs no new catalog. Chips are NOT
// authored per intent — they are generated per turn by buildChips() in app.js
// from `theme` + `deeper`, which is what makes the funnel depth-aware and
// non-repeating.
// ---------------------------------------------------------------------------

// Short helpers so answer() strings stay grounded in the record.
// NB: not named `L` — that is Leaflet's global and shadowing it breaks the maps.
const loc = (v, lang) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] : v);
function nearestByTag(h, tagEn) {
  return (h.landmarks || []).find((lm) => lm.tag.en === tagEn) || null;
}
function cheapestRate(h) {
  const flat = h.rooms.flatMap((room) => room.rates.map((rate) => ({ room, rate })));
  return flat.reduce((min, cur) => (cur.rate.price < min.rate.price ? cur : min), flat[0]);
}
function cheapestRefundable(h, lang) {
  const flat = h.rooms.flatMap((room) => room.rates.map((rate) => ({ room, rate })));
  const ref = flat.filter(({ rate }) => isRefundableRate(rate, lang));
  const pool = ref.length ? ref : flat;
  return pool.reduce((min, cur) => (cur.rate.price < min.rate.price ? cur : min), pool[0]);
}
function perNightOf(h, rate) {
  return Math.round(rate.price / h.nights);
}
// Rooms matching a roomlist filter. "view" deliberately excludes plain city
// views; with real inventory this should key off a structured viewType field
// rather than a string check (HANDOFF item 5, production note).
// A criterion is either a bare id ("connecting") or a slot with a value
// ({ id: "view", value: "sea" } / { id: "sleeps", value: 4 }). Bare ids are kept
// because intents like `cancellation` pass a plain string.
function criterionId(c) { return typeof c === "string" ? c : c.id; }
function criterionValue(c) { return typeof c === "string" ? undefined : c.value; }

// Rate-level tests. A room qualifies if ANY of its rates does — the card shows
// rate 0, but the guest can still pick a different one inside it.
function anyRate(room, fn) { return (room.rates || []).some(fn); }
function rateHasTag(rate, re) { return ((rate.tags && rate.tags.en) || []).some((t) => re.test(t)); }

function roomMatchesFilter(room, filter, lang) {
  const id = criterionId(filter);
  const value = criterionValue(filter);

  if (id === "view") {
    // No value → any named view (i.e. not the default city view).
    if (value === undefined) return !/city/i.test(room.view.en);
    return viewSlug(room.view.en) === value;
  }
  if (id === "bed") return value === undefined || bedTypesOf(room).includes(value);
  if (id === "connecting") return !!room.connecting;
  if (id === "refundable") return anyRate(room, (rate) => isRefundableRate(rate, lang));
  if (id === "breakfast") return anyRate(room, (rate) => rateHasTag(rate, /breakfast/i));
  // "No prepayment needed" — the guest is asking to pay later, which is a
  // positive requirement even though it reads as a negative.
  if (id === "prepayment") return anyRate(room, (rate) => rateHasTag(rate, /no prepayment/i));
  if (id === "sleeps") return value === undefined || room.sleeps >= value;
  return true;
}

// "Burj Khalifa view" -> "burj khalifa". The enum is derived from the records,
// never hardcoded, so a hotel with a "Marina view" works without touching this.
function viewSlug(viewEn) {
  return String(viewEn).toLowerCase().replace(/\s*view\s*$/, "").trim();
}

// Bed types, read off the hotel's OWN wording. The `bed` field says "1
// extra-large double bed" — it never says king or queen — but the room NAMES
// do, in both languages ("Zaabeel Room Double Queen" / "غرفة زعبيل بسريرين
// كوين"). Calling an extra-large double a "king" would be us deciding that, so
// only what the record actually spells out counts.
const BED_TYPES = {
  king: [/\bking\b/i, /كينج/],
  queen: [/\bqueen\b/i, /كوين/],
  twin: [/\btwin\b/i, /توين/],
  single: [/\bsingle bed/i, /سرير مفرد/],
};

function bedTypesOf(room) {
  const hay = [room.name?.en, room.name?.ar, room.bed?.en, room.bed?.ar].filter(Boolean).join(" ");
  return Object.keys(BED_TYPES).filter((type) => BED_TYPES[type].some((re) => re.test(hay)));
}

// Rate-level requirements the room qualified on. `roomMatchesFilter` only asks
// whether SOME rate satisfies them, so the card must show that rate — quoting
// rate 0 under "6 room types match — no prepayment" would put a "Pay in advance"
// price and tag on the answer to the opposite question.
const RATE_TESTS = {
  refundable: (rate, lang) => isRefundableRate(rate, lang),
  breakfast: (rate) => rateHasTag(rate, /breakfast/i),
  prepayment: (rate) => rateHasTag(rate, /no prepayment/i),
};

function qualifyingRates(room, filter, lang) {
  const rates = room.rates || [];
  const tests = (Array.isArray(filter) ? filter : filter ? [filter] : [])
    .map((f) => RATE_TESTS[criterionId(f)])
    .filter(Boolean);
  if (!tests.length) return rates;
  const ok = rates.filter((rate) => tests.every((fn) => fn(rate, lang)));
  return ok.length ? ok : rates;
}

function rateMatchingFilter(room, filter, lang) {
  return qualifyingRates(room, filter, lang)[0];
}

// "Cheapest room with a king bed" — a superlative, not another filter: it ranks
// what is left after filtering and keeps one. Compared on the RAW rate price;
// a picked date scales every rate by the same ratio, so the ordering — and
// therefore the winner — is identical either way.
function cheapestMatching(h, rooms, filter, lang) {
  const priced = rooms.map((room) => {
    const rate = qualifyingRates(room, filter, lang).reduce((min, r) => (r.price < min.price ? r : min));
    return { room, rate };
  });
  return priced.reduce((min, cur) => (cur.rate.price < min.rate.price ? cur : min));
}

// Superlatives that mean "narrow this to one". Deliberately only the cheap
// direction — nobody asks a booking assistant for the most expensive room.
const CHEAPEST_PHRASES = [
  "cheapest", "least expensive", "lowest price", "lowest rate", "best price", "most affordable",
  "ارخص", "اقل سعر", "اقل الاسعار", "افضل سعر",
];

function detectCheapest(query) {
  if (!query) return false;
  const q = normalizeAr(query.toLowerCase());
  return CHEAPEST_PHRASES.some((p) => kwHit(q, p));
}

// `filter` takes a single id or a list. A list is an AND: "connecting rooms
// with a view" has to satisfy both, not either.
function roomsMatching(h, filter, lang) {
  if (!filter) return h.rooms;
  const filters = Array.isArray(filter) ? filter : [filter];
  return h.rooms.filter((room) => filters.every((f) => roomMatchesFilter(room, f, lang)));
}

// Requirement phrases. Adjectival rather than verb phrases: they render as a
// list after an em dash, so nothing has to agree with the room count and a
// further requirement can be added without the sentence collapsing.
const ROOM_CRITERIA = {
  connecting: { en: "connecting", ar: "متصلة" },
  view: { en: "with a named view", ar: "بإطلالة محددة" },
  refundable: { en: "with free cancellation", ar: "بإلغاء مجاني" },
  bed: { en: "by bed type", ar: "حسب نوع السرير" },
  breakfast: { en: "with breakfast", ar: "مع الإفطار" },
  prepayment: { en: "no prepayment", ar: "بدون دفع مسبق" },
  sleeps: { en: "sleeps", ar: "يتسع لـ" },
};

// Deliberately narrow — NOT the intents' own keyword lists. cheapest_refundable
// carries "cheapest room", which would read "cheapest room with a view" as a
// refundable requirement it never was.
const CRITERIA_KEYWORDS = {
  connecting: ["connecting", "adjoining", "interconnect", "two rooms", "rooms together", "adjacent", "متصلة", "متجاورة", "غرفتين"],
  view: ["with a view", "a view", "view", "scenic", "overlooking", "اطلالة", "منظر", "بإطلالة", "تطل"],
  refundable: ["refundable", "free cancellation", "cancellation", "cancel", "قابل للاسترداد", "الغاء مجاني", "إلغاء مجاني", "الاسترداد"],
  bed: ["bed", "beds", "king", "queen", "twin", "سرير", "سريرين", "اسرة", "كينج", "كوين", "توين"],
  breakfast: ["breakfast", "half board", "board basis", "افطار", "إفطار", "فطور"],
  prepayment: ["no prepayment", "without prepayment", "pay later", "pay at the hotel", "بدون دفع مسبق", "الدفع لاحقا", "ادفع لاحقا"],
};

// The intent that owns each requirement on its own, so a single unvalued
// criterion gets that intent's hand-written copy rather than a generated one.
const CRITERION_INTENT = {
  view: "rooms_view", connecting: "rooms_connecting",
  refundable: "cancellation", breakfast: "breakfast",
};

// Phrases that INVERT a requirement, keyed by the requirement they invert.
// A flat matcher cannot represent "not X", so rather than confidently answering
// the opposite of what was asked, a negated requirement is dropped from the
// slots AND blocks the intent that owns it (see `negatedIntents`) — the query
// lands on the soft redirect, which also logs it as a real miss.
// "no prepayment" is deliberately absent: that is a positive requirement.
const NEGATED_PHRASES = {
  view: ["without a view", "without view", "no view", "not a view", "بدون اطلالة", "بدون إطلالة", "بدون منظر"],
  breakfast: ["without breakfast", "no breakfast", "بدون افطار", "بدون إفطار", "بدون فطور"],
  connecting: ["not connecting", "no connecting", "without connecting", "غير متصلة", "بدون غرف متصلة"],
  refundable: ["non refundable", "non-refundable", "not refundable", "غير قابل للاسترداد", "بدون الغاء مجاني"],
};

// Which requirements a query explicitly asks NOT to have.
function detectNegatedCriteria(query) {
  if (!query) return [];
  const q = normalizeAr(query.toLowerCase());
  return Object.keys(NEGATED_PHRASES).filter((id) => NEGATED_PHRASES[id].some((p) => q.includes(normalizeAr(p))));
}

// The intents a negated query must NOT be routed to. Blocking is narrow on
// purpose: "a non-refundable room with a sea view" still answers the view part.
function negatedIntents(query) {
  return detectNegatedCriteria(query).map((id) => CRITERION_INTENT[id]).filter(Boolean);
}

// The view enum, derived from the records rather than hardcoded — a hotel with
// a "Marina view" starts matching without any change here.
// Each value gets tokens from both languages: the full label, and the label
// minus the generic word ("Sea view" -> "sea"; "إطلالة على القناة" -> "القناة").
function viewValueTokens() {
  const out = {};
  for (const h of HOTELS) {
    for (const room of h.rooms || []) {
      const slug = viewSlug(room.view.en);
      if (out[slug]) continue;
      const ar = room.view.ar || "";
      out[slug] = [
        room.view.en.toLowerCase(),
        slug,
        ar,
        ar.replace(/^\s*إطلالة\s*(على)?\s*/, "").trim(),
      ].filter(Boolean);
    }
  }
  return out;
}

// Which room requirements a free-text query stacks, and with what values.
function detectRoomCriteria(query) {
  if (!query) return [];
  const q = normalizeAr(query.toLowerCase());
  const negated = detectNegatedCriteria(query);

  const found = [];
  for (const id of Object.keys(CRITERIA_KEYWORDS)) {
    if (negated.includes(id)) continue;
    if (CRITERIA_KEYWORDS[id].some((k) => kwHit(q, k))) found.push({ id });
  }

  // A view NAME is only looked for once the view criterion has fired, so a
  // stray "city" or "canal" elsewhere in a sentence cannot invent a filter.
  const view = found.find((c) => c.id === "view");
  if (view) {
    const tokens = viewValueTokens();
    for (const slug of Object.keys(tokens)) {
      if (tokens[slug].some((tok) => kwHit(q, tok))) { view.value = slug; break; }
    }
  }

  // Same rule for bed type. Without a type ("what beds are there?") the
  // criterion filters nothing — every room has a bed — so it is dropped rather
  // than left to match everything and pad the requirement list.
  const bed = found.find((c) => c.id === "bed");
  if (bed) {
    for (const type of Object.keys(BED_TYPES)) {
      if (CRITERIA_KEYWORDS.bed.some((k) => BED_TYPES[type].some((re) => re.test(k)) && kwHit(q, k))) { bed.value = type; break; }
    }
    if (bed.value === undefined) found.splice(found.indexOf(bed), 1);
  }

  // Occupancy: "sleeps 4", "for 4 people", "4 guests", "٤ أشخاص".
  const cap = q.match(/(?:sleeps?|fits?|for)\s+(\d)\b/) ||
              q.match(/(\d)\s*(?:people|persons|guests|adults|pax|اشخاص|ضيوف|بالغين|افراد)/);
  if (cap) found.push({ id: "sleeps", value: Number(cap[1]) });

  return found;
}

// Reply for a query that stacked requirements. Answering with one filter
// silently dropped the other, so the list showed rooms that failed the
// requirement the guest had actually typed.
// Renders one requirement as a phrase, using the hotel's OWN wording for a
// valued slot — "with a Sea view", not "with a sea view" reconstructed from the
// slug, so the phrase always matches what the room cards say.
function criterionPhrase(h, c, lang) {
  const id = criterionId(c), value = criterionValue(c);
  if (id === "view" && value !== undefined) {
    // Looks past this hotel: the no-match sentence still has to name the view
    // the guest asked for, and only a hotel that HAS it carries the label.
    const rooms = [h, ...HOTELS].flatMap((x) => x.rooms || []);
    const room = rooms.find((r) => viewSlug(r.view.en) === value);
    const label = room ? room.view[lang] : value;
    return lang === "ar" ? label : `with a ${label.replace(/\s*view\s*$/i, "")} view`;
  }
  if (id === "sleeps" && value !== undefined) {
    return lang === "ar" ? `يتسع لـ${arNum(value)} أشخاص` : `${ROOM_CRITERIA.sleeps.en} ${value}`;
  }
  if (id === "bed" && value !== undefined) {
    const ar = { king: "سرير كينج", queen: "سرير كوين", twin: "سريران منفصلان", single: "سرير مفرد" };
    return lang === "ar" ? (ar[value] || value) : `with a ${value} bed`;
  }
  return (ROOM_CRITERIA[id] && ROOM_CRITERIA[id][lang]) || id;
}

// Can this hotel's record even answer the requirement? Occupancy and bed type
// are only recorded for the deep hotels, and "No room type matches — sleeps 4"
// would read as *this hotel has no such room* when the truth is we don't know.
function criterionAnswerable(h, c) {
  const id = criterionId(c);
  if (id === "sleeps") return (h.rooms || []).some((r) => typeof r.sleeps === "number");
  if (id === "bed") return (h.rooms || []).some((r) => bedTypesOf(r).length);
  return true;
}

// One caveat sentence per requirement the record cannot speak to.
const UNANSWERABLE_NOTE = {
  sleeps: { en: "Room capacity isn't on file here.", ar: "عدد النزلاء لكل غرفة غير مسجّل هنا." },
  bed: { en: "Bed type isn't on file here.", ar: "نوع السرير غير مسجّل هنا." },
};

function combinedRoomsAnswer(h, lang, criteria, opts = {}) {
  const usable = criteria.filter((c) => criterionAnswerable(h, c));
  const dropped = criteria.filter((c) => !criterionAnswerable(h, c));
  const sep = lang === "ar" ? "، " : ", ";
  const list = usable.map((c) => criterionPhrase(h, c, lang)).join(sep);
  // Stated, not swallowed — the guest asked for it and the filter ignored it.
  const caveat = dropped
    .map((c) => UNANSWERABLE_NOTE[criterionId(c)])
    .filter(Boolean)
    .map((note) => " " + note[lang])
    .join("");

  if (!usable.length) {
    return {
      intent: "rooms_combined", theme: "rooms", kind: "roomlist", source: "record",
      text: lang === "ar" ? `${caveat.trim()} إليك كل أنواع الغرف.` : `${caveat.trim()} Here are all the room types.`,
      widget: {},
    };
  }
  const matched = roomsMatching(h, usable, lang);
  const n = matched.length;

  if (!n) {
    return {
      intent: "rooms_combined", theme: "rooms", kind: null, source: "record",
      text: lang === "ar" ? `لا توجد غرفة مطابقة — ${list}.${caveat}` : `No room type matches — ${list}.${caveat}`,
      widget: {},
    };
  }
  // "Cheapest room with a king bed" asked for ONE room, so the list is ranked
  // down to one and the sentence says how many it beat. `rank` rides on the
  // widget so the renderer narrows identically off the same filter.
  const total = h.rooms.length;
  if (opts.cheapest && n > 1) {
    return {
      intent: "rooms_combined", theme: "rooms", kind: "roomlist", source: "record",
      text: lang === "ar"
        ? `الأرخص من بين ${arNum(n)} أنواع غرف مطابقة — ${list}.${caveat}`
        : `The cheapest of ${n} room types that match — ${list}.${caveat}`,
      widget: { filter: usable, rank: "cheapest", label: { en: list, ar: list } },
    };
  }
  // A single match carries the denominator itself and drops "tap to compare" —
  // the widget shows the full card, so there is nothing to tap and nothing to
  // compare it against.
  return {
    intent: "rooms_combined", theme: "rooms", kind: "roomlist", source: "record",
    text: lang === "ar"
      ? n === 1
        ? `نوع واحد من أصل ${arNum(total)} مطابق — ${list}.${caveat}`
        : `${arNum(n)} من أنواع الغرف مطابقة — ${list}.${caveat} اضغط للمقارنة.`
      : n === 1
        ? `1 of ${total} room types matches — ${list}.${caveat}`
        : `${n} room types match — ${list}.${caveat} Tap to compare.`,
    widget: { filter: usable, label: { en: list, ar: list } },
  };
}

// ---------------------------------------------------------------------------
// Intent catalog. `theme` drives the depth-aware funnel; `deeper` lists
// same-theme follow-ups offered while the user is still shallow in that theme.
// ---------------------------------------------------------------------------
const INTENTS = [
  // ---- REVIEWS ----
  {
    id: "reviews", theme: "reviews",
    kw: ["review", "rating", "score", "overall", "guests say", "good hotel", "worth it", "تقييم", "تقييمات", "اراء الضيوف", "رأي الضيوف", "تجربة الضيوف", "كم التقييم"],
    answer: (h, lang) => ({
      kind: "reviews", source: "reviews",
      text: lang === "ar" ? `حصل ${h.name.ar} على ${h.rating} (${h.ratingWord.ar}) من ${h.basedOn} تقييماً — الأقوى في ${catAr(topCategory(h))}.` : `${h.name.en} scores ${h.rating} (${h.ratingWord.en}) from ${h.basedOn} reviews — strongest on ${topCategory(h)}.`,
      widget: { scoreMode: "overall", topic: null },
    }),
    deeper: ["cat_clean", "cat_service", "quiet", "family"],
  },
  {
    id: "cat_clean", theme: "reviews", kw: ["clean", "cleanliness", "hygiene", "spotless", "housekeeping", "نظافة", "نظيف", "تنظيف"],
    answer: (h, lang) => ({
      kind: "reviews", source: "reviews",
      text: lang === "ar" ? `النظافة ${h.ratingBreakdown.cleanliness} — يخصّ الضيوف الغرف النظيفة تماماً بالذكر.` : `Cleanliness scores ${h.ratingBreakdown.cleanliness} — guests single out spotless rooms.`,
      widget: { scoreMode: "category", category: "cleanliness", topic: "cleanliness" },
    }),
    deeper: ["cat_service", "quiet"],
  },
  {
    id: "cat_service", theme: "reviews", kw: ["service", "staff", "reception", "helpful staff", "خدمة", "الموظفين", "الاستقبال", "طاقم العمل"],
    answer: (h, lang) => ({
      kind: "reviews", source: "reviews",
      text: lang === "ar" ? `الخدمة ${h.ratingBreakdown.service} — يُذكر الطاقم في كل تقييم تقريباً.` : `Service scores ${h.ratingBreakdown.service} — staff come up in almost every review.`,
      widget: { scoreMode: "category", category: "service", topic: "service" },
    }),
    deeper: ["cat_clean", "quiet"],
  },
  {
    id: "quiet", theme: "reviews", kw: ["quiet", "noise", "noisy", "calm", "peaceful", "vibe", "atmosphere", "lively", "هادئ", "هدوء", "ضجيج", "ازعاج", "صاخب", "جو الفندق", "اجواء"],
    answer: (h, lang) => ({
      kind: "reviews", source: "reviews",
      text: lang === "ar" ? "يصفه الضيوف بالهادئ والمناسب للأعمال أكثر من كونه مكاناً صاخباً — ولا يوجد تقييم منفصل للضوضاء." : "Guests describe it as calm and business-leaning rather than a party scene — noise isn't separately rated.",
      widget: { scoreMode: "category", category: "service", topic: "vibe" },
    }),
    deeper: ["family", "cat_service"],
  },
  {
    id: "family", theme: "reviews", kw: ["family", "families", "kid", "kids", "children friendly", "toddler", "عائلي", "عائلات", "اطفال", "طفل", "للعائلة"],
    answer: (h, lang) => ({
      kind: "muslim", source: "reviews",
      text: lang === "ar" ? "مناسب لإقامة عائلية — هذه الصورة الصريحة، بما في ذلك ما يجب أخذه في الحسبان." : "Good for a family stay — here's the honest picture, including what to weigh up.",
      widget: {},
    }),
    deeper: ["rooms_connecting", "children"],
  },

  // ---- LOCATION ----
  {
    id: "location", theme: "location",
    kw: ["location", "where", "area", "neighbourhood", "neighborhood", "nearby", "near", "surroundings", "far", "موقع", "وين الفندق", "اين يقع", "المنطقة", "قريب", "حول الفندق", "بعيد", "يقع"],
    answer: (h, lang) => {
      const first = h.landmarks[0];
      return {
        kind: "location", source: "record",
        text: lang === "ar"
          ? `${h.address.ar} — ${first.name.ar} على بعد ${distLabel(first.dist, lang)}، والمترو على بعد ${distLabel(nearestByTag(h, "Transport")?.dist, lang) || "مسافة قريبة"}.`
          : `${h.address.en} — ${first.name.en} is ${first.dist} away, and the metro ${nearestByTag(h, "Transport")?.dist || "nearby"}.`,
        widget: {},
      };
    },
    deeper: ["mall", "airport", "dining_nearby"],
  },
  {
    id: "mall", theme: "location", kw: ["mall", "shopping", "shops", "souk", "مول", "تسوق", "اسواق", "مركز تجاري", "سوق"],
    answer: (h, lang) => {
      const lm = nearestByTag(h, "Shopping");
      return {
        kind: null, source: "record",
        text: lang === "ar"
          ? lm
            ? `أقرب مركز تسوق هو ${lm.name.ar}، على بعد ${distLabel(lm.dist, lang)} — نحو ${driveMinutes(lm.dist)} دقيقة بالسيارة.`
            : "لا يوجد مركز تسوق مسجل لهذه الإقامة."
          : lm
            ? `Nearest shopping is ${lm.name.en}, ${lm.dist} away — about ${driveMinutes(lm.dist)} min by car.`
            : "I don't have a shopping landmark on file for this stay.",
      };
    },
    deeper: ["airport", "dining_nearby"],
  },
  {
    id: "airport", theme: "location", kw: ["airport", "dxb", "flight", "transfer", "terminal", "مطار", "رحلة الطيران", "توصيل من المطار"],
    answer: (h, lang) => {
      const air = (h.landmarks || []).find((lm) => /airport/i.test(lm.name.en));
      const metro = nearestByTag(h, "Transport");
      return {
        kind: null, source: "record",
        text: lang === "ar"
          ? air
            ? `${air.name.ar} على بعد ${distLabel(air.dist, lang)}، نحو ${driveMinutes(air.dist)} دقيقة بالسيارة${metro && metro !== air ? `؛ و${metro.name.ar} على بعد ${distLabel(metro.dist, lang)} سيراً` : ""}.`
            : "لا تتوفر مسافة المطار لهذه الإقامة."
          : air
            ? `${air.name.en} is ${air.dist} away, roughly ${driveMinutes(air.dist)} min by car${metro && metro !== air ? `; ${metro.name.en} is ${metro.dist} on foot` : ""}.`
            : "I don't have an airport distance on file for this stay.",
      };
    },
    deeper: ["mall", "dining_nearby"],
  },
  {
    id: "dining_nearby", theme: "location", kw: ["eat nearby", "restaurants nearby", "food nearby", "cafe", "dine out", "eat out", "مطاعم قريبة", "اكل قريب", "مقاهي", "كافيه", "مطاعم بالجوار"],
    answer: (h, lang) => {
      const spots = (h.landmarks || []).filter((lm) => lm.tag.en === "Dining");
      return {
        kind: "location", source: "record",
        text: lang === "ar"
          ? spots.length
            ? `${spots.map((s) => `${s.name.ar} (${distLabel(s.dist, lang)})`).join(" و")} هي الأقرب — وكلاهما على مسافة مشي.`
            : "لا توجد مطاعم قريبة مسجلة لهذه الإقامة."
          : spots.length
            ? `${spots.map((s) => `${s.name.en} (${s.dist})`).join(" and ")} are the closest — both walkable.`
            : "I don't have nearby dining on file for this stay.",
        widget: {},
      };
    },
    deeper: ["mall", "dining_onsite"],
  },

  // ---- ROOMS / PRICING ----
  {
    id: "book", theme: "rooms", kw: ["book", "reserve", "room", "rooms", "available", "availability", "suite", "احجز", "حجز", "غرفة", "غرف", "جناح", "اجنحة", "متاح", "توفر"],
    answer: (h, lang) => ({
      kind: "roomlist", source: "record",
      // "Tap any room" only makes sense against a list — a one-room hotel gets
      // the full card, with the beds and cancellation already on it.
      text: h.rooms.length === 1
        ? (lang === "ar" ? `لـ ${h.nights} ليالٍ — هذا هو نوع الغرفة الوحيد المتاح.` : `For ${h.nights} nights — this is the only room type available.`)
        : (lang === "ar" ? `لـ ${h.nights} ليالٍ — اضغط أي غرفة لمعرفة الأسرّة والسعة وسياسة الإلغاء.` : `For ${h.nights} nights — tap any room for beds, occupancy and cancellation.`),
      widget: { filter: "all", label: null },
    }),
    deeper: ["rooms_view", "rooms_connecting", "cheapest_refundable", "price"],
  },
  {
    id: "rooms_view", theme: "rooms",
    kw: ["room with a view", "rooms with a view", "with a view", "view room", "sea view", "burj khalifa view", "skyline view", "best view", "scenic", "غرفة بمنظر", "اطلالة", "منظر", "غرفة باطلالة", "اطلالة على برج خليفة"],
    answer: (h, lang) => {
      const n = roomsMatching(h, "view", lang).length;
      return {
        kind: "roomlist", source: "record",
        // One match renders as a full card, so it neither reads as a plural nor
        // invites a tap that does nothing.
        text: lang === "ar"
          ? (!n ? "كل الغرف هنا بإطلالة على المدينة." : n === 1 ? "نوع غرفة واحد بإطلالة محددة." : `${n} أنواع غرف بإطلالة محددة — اضغط للمقارنة.`)
          : (!n ? "Every room here is a city view." : n === 1 ? "One room type comes with a named view." : `${n} room types come with a named view — tap to compare.`),
        widget: { filter: "view", label: { en: "with a view", ar: "بإطلالة" } },
      };
    },
    deeper: ["rooms_connecting", "cheapest_refundable"],
  },
  {
    id: "rooms_connecting", theme: "rooms",
    kw: ["connecting", "adjoining", "interconnect", "family room", "family rooms", "two rooms", "rooms together", "adjacent room", "غرف متصلة", "غرفتين متصلة", "غرف متجاورة", "متجاورة", "غرفتين"],
    answer: (h, lang) => {
      const n = roomsMatching(h, "connecting", lang).length;
      return {
        kind: "roomlist", source: "record",
        text: lang === "ar" ? (n ? `${n} أنواع غرف يمكن وصلها أو تستوعب عائلة معاً — اضغط للمقارنة.` : "لا توجد غرف متصلة مسجلة لهذه الإقامة.") : (n ? `${n} room types can connect or sleep a family together — tap to compare.` : "No connecting room types are on file for this stay."),
        widget: { filter: "connecting", label: { en: "connecting / family", ar: "متصلة / عائلية" } },
      };
    },
    deeper: ["rooms_view", "children"],
  },
  {
    id: "price", theme: "rooms", kw: ["price", "cost", "how much", "total", "expensive", "cheap", "pay for", "fees", "سعر", "كم يكلف", "التكلفة", "غالي", "رخيص", "المجموع", "كم السعر", "الرسوم"],
    answer: (h, lang) => ({
      kind: "rooms", source: "record",
      text: lang === "ar" ? "هذا التفصيل الكامل لتواريخك — يشمل الليالي والتأمين ورسوم السياحة." : "Here's the full breakdown for your dates — nights, deposit and tourism fee included.",
      widget: { mode: "total_cost" },
    }),
    deeper: ["cheaper_dates", "payment", "cancellation"],
  },
  {
    id: "cheapest_refundable", theme: "rooms", kw: ["cheapest refundable", "cheapest room", "lowest price", "refundable", "ارخص غرفة", "اقل سعر", "قابل للاسترداد", "ارخص سعر"],
    answer: (h, lang) => {
      const c = cheapestRefundable(h, lang);
      return {
        kind: "rooms", source: "record",
        text: lang === "ar" ? `أرخص سعر قابل للاسترداد: ${c.room.name.ar} بـ ${perNightOf(h, c.rate)} ريال لليلة.` : `Lowest refundable rate: ${c.room.name.en} at ${perNightOf(h, c.rate)} SAR a night.`,
        widget: { mode: "cheapest" },
      };
    },
    deeper: ["cancellation", "breakfast"],
  },
  {
    id: "cancellation", theme: "rooms", kw: ["cancel", "cancellation", "refund policy", "free cancellation", "الغاء", "الاسترداد", "سياسة الاسترداد", "استرجاع المبلغ", "سياسة الالغاء", "الغاء مجاني"],
    // Answers with the rooms, not just the policy. "show rooms with free
    // cancellation" routes here (this intent sits above rooms_view in PRIORITY),
    // and a text-only reply left the actual ask — show me the rooms —
    // unanswered. The list is filtered to rooms that really do carry a
    // refundable rate rather than asserting "most rates".
    answer: (h, lang) => {
      const n = roomsMatching(h, "refundable", lang).length;
      // No widget when nothing matches: the roomlist would render its own
      // "no rooms match" note directly under a sentence that already said so.
      if (!n) {
        return {
          kind: null, source: "record",
          text: lang === "ar" ? "لا يوجد سعر قابل للإلغاء المجاني على هذه التواريخ." : "No rate on these dates carries free cancellation.",
        };
      }
      const en = n === 1
        ? "1 room type includes free cancellation up to a set date — look for the “Free cancellation” tag on the rate."
        : `${n} room types include free cancellation up to a set date — look for the “Free cancellation” tag on the rate.`;
      return {
        kind: "roomlist", source: "record",
        text: lang === "ar"
          ? `${arNum(n)} من أنواع الغرف تشمل إلغاءً مجانياً حتى تاريخ محدد — ابحث عن وسم «إلغاء مجاني» على السعر.`
          : en,
        widget: { filter: "refundable", label: { en: "free cancellation", ar: "إلغاء مجاني" } },
      };
    },
    deeper: ["breakfast", "cheapest_refundable"],
  },
  {
    id: "breakfast", theme: "rooms", kw: ["breakfast", "half board", "meal plan", "board basis", "فطور", "افطار", "نصف اقامة", "وجبات"],
    answer: (h, lang) => ({
      kind: null, source: "record",
      text: lang === "ar" ? "الإفطار مشمول في كل الأسعار المعروضة لهذه التواريخ — وكل سعر يذكر ذلك صريحاً." : "Breakfast is included on every rate currently offered for these dates — each rate lists it explicitly.",
    }),
    deeper: ["cancellation", "dining_onsite"],
  },
  {
    id: "cheaper_dates", theme: "rooms", kw: ["cheaper date", "cheaper dates", "other dates", "different dates", "flexible dates", "cheaper price", "تواريخ ارخص", "تواريخ اخرى", "تاريخ اخر", "مواعيد ارخص", "تواريخ مرنة"],
    answer: (h, lang) => ({
      kind: "cheaper_dates", source: "indicative",
      text: lang === "ar" ? "تواريخ قريبة أرخص من تواريخك — نفس نوع الغرفة." : "A couple of nearby dates come in cheaper than yours — same room type.",
      widget: {},
    }),
    deeper: ["price"],
  },
  {
    id: "payment", theme: "rooms", kw: ["installment", "instalment", "tabby", "tamara", "mada", "apple pay", "pay later", "split payment", "تقسيط", "اقساط", "تابي", "تمارا", "مدى", "ابل باي", "الدفع لاحقا", "تقسيم الدفع"],
    answer: (h, lang) => ({
      kind: null, source: "record",
      text: lang === "ar"
        ? `يمكنك الدفع عبر ${(loc(h.payment, lang) || []).join("، ")}.`
        : `You can pay with ${(loc(h.payment, lang) || []).join(", ")}.`,
    }),
    deeper: ["price", "cancellation"],
  },

  // ---- PRACTICAL (tangent-eligible theme; see HANDOFF item 14C) ----
  {
    id: "checkin", theme: "practical",
    kw: ["check-in", "check in", "checkin", "check-out", "check out", "checkout", "what time", "arrival time", "early arrival", "تسجيل الوصول", "تسجيل المغادرة", "وقت الوصول", "وقت المغادرة", "وقت الدخول", "وقت الخروج", "متى الوصول"],
    answer: (h, lang) => ({
      kind: "kv", source: "record",
      text: lang === "ar"
        ? `تسجيل الوصول ${loc(h.policies.checkIn, lang)}، وتسجيل المغادرة ${loc(h.policies.checkOut, lang)}.`
        : `Check-in ${loc(h.policies.checkIn, lang).toLowerCase()}, check-out ${loc(h.policies.checkOut, lang).toLowerCase()}.`,
      widget: {
        title: { en: "Check-in / out", ar: "الوصول والمغادرة" },
        rows: [
          [{ en: "Check-in", ar: "تسجيل الوصول" }, h.policies.checkIn],
          [{ en: "Check-out", ar: "تسجيل المغادرة" }, h.policies.checkOut],
          [{ en: "Late check-in", ar: "وصول متأخر" }, h.policies.lateCheckIn],
        ],
      },
    }),
    deeper: ["children", "policies"],
  },
  {
    id: "children", theme: "practical",
    kw: ["child policy", "children policy", "kids policy", "child age", "children allowed", "cot", "crib", "extra bed", "infant", "سياسة الاطفال", "عمر الطفل", "سرير اضافي", "مهد", "سرير اطفال"],
    answer: (h, lang) => ({
      kind: "kv", source: "record",
      text: lang === "ar" ? "الأطفال الأصغر سناً مغطّون جيداً هنا." : "Younger children are well covered here.",
      widget: {
        title: { en: "Children", ar: "الأطفال" },
        rows: [
          [{ en: "Child under 4", ar: "طفل أقل من ٤" }, h.children.under4],
          [{ en: "Cot", ar: "سرير أطفال" }, h.children.cot],
          [{ en: "Extra bed", ar: "سرير إضافي" }, h.children.extraBed],
        ],
      },
    }),
    deeper: ["policies", "checkin"],
  },
  {
    id: "policies", theme: "practical",
    kw: ["policy", "policies", "rules", "house rules", "pet", "pets", "smoking", "deposit", "id required", "سياسة", "قواعد الفندق", "حيوانات", "التدخين", "تدخين", "وديعة", "تأمين", "الهوية"],
    answer: (h, lang) => ({
      kind: "kv", source: "record",
      text: lang === "ar" ? "أهم السياسات لإقامتك:" : "The key policies for your stay:",
      widget: {
        title: { en: "Hotel policies", ar: "سياسات الفندق" },
        rows: [
          [{ en: "Deposit", ar: "التأمين" }, h.policies.deposit],
          [{ en: "Pets", ar: "الحيوانات" }, h.policies.pets],
          [{ en: "Smoking", ar: "التدخين" }, h.policies.smoking],
          [{ en: "ID", ar: "الهوية" }, h.policies.id],
        ],
      },
    }),
    deeper: ["checkin", "children"],
  },

  // ---- AMENITIES ----
  {
    id: "amenities", theme: "amenities", kw: ["amenit", "facilit", "wifi", "wi-fi", "parking", "what's there", "whats there", "مرافق", "خدمات", "واي فاي", "انترنت", "مواقف", "باركنج", "المرافق المتوفرة"],
    answer: (h, lang) => ({
      kind: "amenities", source: "record",
      // Names the actual standouts instead of promising them. "the standouts
      // first, then everything else" described the layout of the widget rather
      // than the hotel, so the sentence carried no information on its own.
      text: amenityOpener(h, lang),
      widget: { mode: "overview" },
    }),
    deeper: ["pool", "spa", "gym", "dining_onsite"],
  },
  {
    id: "pool", theme: "amenities", kw: ["pool", "swim", "swimming", "beach", "مسبح", "مسابح", "سباحة", "شاطئ"],
    answer: (h, lang) => ({
      kind: "amenities", source: "record",
      text: lang === "ar" ? "مسبحان، ويشير الضيوف إليهما دائماً كأبرز مزايا الإقامة." : "Two pools, and guests consistently call them out as a stay highlight.",
      widget: { mode: "single", icon: "waves" },
    }),
    deeper: ["spa", "gym"],
  },
  {
    id: "spa", theme: "amenities", kw: ["spa", "wellness", "massage", "hammam", "سبا", "مساج", "حمام مغربي", "عافية"],
    answer: (h, lang) => ({
      kind: "amenities", source: "record",
      text: lang === "ar" ? "يوجد مركز سبا وعافية كامل داخل الفندق. مواعيد الجلسات غير مسجلة." : "There's a full spa & wellness centre on-site. Treatment hours aren't on file.",
      widget: { mode: "single", icon: "sparkle" },
    }),
    deeper: ["pool", "gym"],
  },
  {
    id: "gym", theme: "amenities", kw: ["gym", "fitness", "workout", "exercise", "نادي رياضي", "جيم", "لياقة", "تمارين", "رياضة"],
    answer: (h, lang) => ({
      kind: "amenities", source: "record",
      text: lang === "ar" ? "يتوفر نادٍ رياضي. مواعيد العمل غير مسجلة." : "A fitness centre is available. Opening hours aren't on file.",
      widget: { mode: "single", icon: "dumbbell" },
    }),
    deeper: ["pool", "spa"],
  },
  {
    id: "dining_onsite", theme: "amenities",
    // "How is the food?" is a food question, not an on-site-vs-nearby question,
    // so it answers with both — which is why the bare terms live here and the
    // explicitly-nearby phrases live on dining_nearby. That only works because
    // dining_nearby now sits ABOVE dining_onsite in PRIORITY; with the old order
    // "restaurants nearby" was swallowed whole, which is why bare "restaurant"
    // was missing and "What kind of restaurants are available" answered with a
    // room list.
    kw: ["restaurant", "restaurants", "hotel restaurant", "restaurants in the hotel", "on-site dining", "room service",
      "dining venue", "cuisine", "how is the food", "the food", "food", "food at the hotel", "dining",
      "where to eat", "eat here", "good food", "menu",
      "مطعم", "مطاعم", "مطاعم الفندق", "مطاعم داخل الفندق", "خدمة الغرف", "مأكولات", "مطبخ الفندق",
      "كيف الطعام", "الطعام", "المطاعم", "الاكل", "وين اكل", "اين اكل"],
    answer: (h, lang) => {
      const onSite = loc(h.diningOnSite, lang) || [];
      const nearby = (h.landmarks || []).filter((lm) => lm.tag.en === "Dining");
      const nearbyList = nearby.map((s) => `${s.name[lang]} · ${distLabel(s.dist, lang)}`);

      // Say what is actually on file. Claiming venues the record does not have
      // is the failure mode DECISIONS.md ranks worst, and two of the four
      // hotels have no dining list at all.
      let text;
      if (lang === "ar") {
        if (!onSite.length && !nearbyList.length) text = "لا توجد تفاصيل مطاعم مسجلة لهذه الإقامة.";
        else if (!onSite.length) text = `لا توجد مطاعم داخلية مسجلة، لكن ${arNum(nearbyList.length)} من الخيارات القريبة على مسافة مشي:`;
        else if (!nearbyList.length) text = `${arNum(onSite.length)} من المطاعم داخل الفندق:`;
        else text = `${arNum(onSite.length)} مطاعم داخل الفندق، و${arNum(nearbyList.length)} خيارات قريبة على مسافة مشي:`;
      } else {
        if (!onSite.length && !nearbyList.length) text = "I don't have dining details on file for this stay.";
        else if (!onSite.length) text = `No on-site venues on file, but ${nearbyList.length} nearby ${nearbyList.length === 1 ? "option is" : "options are"} within a walk:`;
        else if (!nearbyList.length) text = `${onSite.length} on-site venue${onSite.length === 1 ? "" : "s"}:`;
        else text = `${onSite.length} on-site venue${onSite.length === 1 ? "" : "s"}, plus ${nearbyList.length} within a walk:`;
      }

      return {
        kind: onSite.length || nearbyList.length ? "kv" : null,
        source: "record",
        text,
        widget: {
          sections: [
            { title: { en: "On-site dining", ar: "المطاعم داخل الفندق" }, list: onSite },
            { title: { en: "Nearby, walkable", ar: "قريبة على مسافة مشي" }, list: nearbyList },
          ],
        },
      };
    },
    deeper: ["breakfast", "halal"],
  },

  // ---- MUSLIM FRIENDLY (renamed from "faith"; HANDOFF item 15A) ----
  {
    id: "muslim_fit", theme: "muslim",
    kw: ["muslim friendly", "muslim", "halal friendly", "conservative", "faith", "islamic", "ملائم للمسلمين", "للمسلمين", "مسلم", "محافظ", "اسلامي"],
    answer: (h, lang) => ({
      kind: "muslim", source: "reviews",
      text: lang === "ar" ? "هل هو ملائم للمسلمين؟ هذه الصورة الصريحة:" : "Is it Muslim friendly? Here's the honest picture:",
      widget: {},
    }),
    deeper: ["halal", "prayer", "vibe"],
  },
  {
    id: "halal", theme: "muslim", kw: ["halal", "arabic food", "middle eastern", "pork", "حلال", "طعام حلال", "اكل عربي", "شرق اوسطي", "خنزير"],
    answer: (h, lang) => ({
      kind: null, source: "reviews",
      // Same call as the qibla sentence: "I don't have a halal certification on
      // file" is data-availability language, not an answer. The claim that is
      // actually made — guests *describe* the options as halal-friendly — is
      // already hedged by attributing it to reviews rather than to the hotel,
      // which is what keeps this honest.
      text: lang === "ar" ? "يذكر الضيوف خيارات شرق أوسطية ملائمة للحلال داخل الفندق وقريباً منه." : "Guests describe halal-friendly Middle Eastern options on-site and nearby.",
    }),
    deeper: ["prayer", "dining_onsite"],
  },
  {
    id: "prayer", theme: "muslim", kw: ["prayer", "musalla", "mosque", "qibla", "pray", "صلاة", "مصلى", "مسجد", "القبلة", "اصلي"],
    answer: (h, lang) => ({
      kind: null, source: "record",
      // The qibla sentence is deliberately gone. "Qibla-in-room isn't on file"
      // is data-availability language, not an answer — it tells the guest
      // nothing about the hotel and reads as a system message. The honesty this
      // answer owes the reader is already carried by "no dedicated prayer room
      // is mentioned in guest reviews", which is a real finding.
      text: lang === "ar"
        ? `لا يذكر الضيوف وجود غرفة صلاة مخصصة في هذا الفندق؛ وأقرب مسجد هو ${h.muslim.mosque.name.ar} على بعد ${distLabel(h.muslim.mosque.dist, lang)}.`
        : `No dedicated prayer room is mentioned in guest reviews for this property; the nearest mosque is ${h.muslim.mosque.name.en}, ${h.muslim.mosque.dist} away.`,
    }),
    deeper: ["halal", "vibe"],
  },
  {
    id: "vibe", theme: "muslim", kw: ["bar", "alcohol", "party", "nightlife", "drink", "club", "خمور", "كحول", "مشروبات كحولية", "حفلات", "نادي ليلي", "سهر"],
    answer: (h, lang) => ({
      kind: null, source: "reviews",
      text: lang === "ar"
        ? `جدير بالمعرفة: يوجد ${loc(h.muslim.vibe, lang)}. تُقدَّم الكحوليات داخل الفندق — ومع ذلك يصف الضيوف الجو العام بالهادئ لا الصاخب.`
        : `Worth knowing: it has a ${loc(h.muslim.vibe, lang)}. Alcohol is served on-site — guests still describe the overall feel as calm rather than a party scene.`,
    }),
    deeper: ["halal", "quiet"],
  },
];

// Arabic names for the ratingBreakdown category keys, used when an answer
// names its strongest category inline.
const CATEGORY_AR = { location: "الموقع", cleanliness: "النظافة", service: "الخدمة" };
function catAr(key) {
  return CATEGORY_AR[key] || key;
}

function topCategory(h) {
  const b = h.ratingBreakdown;
  return Object.keys(b).reduce((best, k) => (b[k] > b[best] ? k : best), Object.keys(b)[0]);
}

// Most specific FIRST. This resolves the real collisions found in the audit
// (HANDOFF items 1 + 14B): "child policy" must beat `family`, "family rooms"
// must beat `family`, "room service" must beat `cat_service`, "halal friendly"
// must beat `halal`, "refund policy" must beat `policies`.
// Reachable by free text, never offered as a chip.
//   book  — the advance CTA already points there.
//   price — "What is the total price?" reads like a system query, and its
//           answer is a cost breakdown the room cards already price per night.
const CHIP_SUPPRESSED = new Set(["book", "price"]);

const PRIORITY = [
  "muslim_fit", "halal", "prayer", "vibe",
  "cancellation", "children", "checkin", "policies",
  "rooms_connecting", "rooms_view",
  // dining_nearby BEFORE dining_onsite: on-site now owns the bare terms
  // ("restaurant", "food", "مطاعم"), which are substrings of every nearby
  // phrase, so nearby has to claim "restaurants nearby" first.
  // Both stay ABOVE cat_service, which is what keeps "room service" out of the
  // service-rating answer.
  "dining_nearby", "dining_onsite",
  "cat_clean", "cat_service", "quiet", "family",
  "mall", "airport", "location",
  "cheaper_dates", "cheapest_refundable", "breakfast", "payment", "book", "price",
  // pool BEFORE spa: Arabic "سبا" (spa) is a prefix of "سباحة" (swimming), so
  // with spa first every swimming query routed to the spa. Same class as the
  // `friendly` keyword bug — caught by audit gate 1, not by review.
  "pool", "spa", "gym", "amenities", "reviews",
];

const INTENT_BY_ID = Object.fromEntries(INTENTS.map((i) => [i.id, i]));

// Themes eligible as "tangent" suggestions. `rooms` is excluded because the
// advance chip already always points there.
// `rooms` IS in the tangent pool, but its headline (`book`) is suppressed as a
// tangent because the advance chip already points there every turn. Without
// this, rooms-theme detail (cheapest refundable, payment, fees) was reachable
// only as a depth-1 "deeper" chip and so could never surface at all once the
// streak had advanced — 2 topics were stranded.
const TANGENT_THEMES = ["reviews", "location", "amenities", "muslim", "practical", "rooms"];
const TANGENT_SKIP_PRIMARY = new Set(["rooms"]);
// Headline intent per theme — the one offered first when pivoting to it. Keep
// this in sync with `theme` strings, PRIORITY and CHIP_LABEL: renaming a theme
// without its THEME_PRIMARY key silently drops it from the rotation.
const THEME_PRIMARY = {
  reviews: "reviews", location: "location", amenities: "amenities",
  muslim: "muslim_fit", practical: "checkin", rooms: "book",
};

// Chip labels are natural questions in the user's own voice (HANDOFF item 15B
// supersedes the earlier "imperative statements" rule). A label must say what
// you'll get before you tap it, and every one must resolve.
const CHIP_LABEL = {
  reviews: { en: "What's the guest rating?", ar: "ما تقييم الضيوف؟" },
  cat_clean: { en: "How did guests rate cleanliness?", ar: "كيف قيّم الضيوف النظافة؟" },
  cat_service: { en: "How did guests rate the service?", ar: "كيف قيّم الضيوف الخدمة؟" },
  quiet: { en: "Is it quiet at night?", ar: "هل المكان هادئ ليلاً؟" },
  family: { en: "Is it good for families?", ar: "هل هو مناسب للعائلات؟" },
  location: { en: "What's near the hotel?", ar: "ما القريب من الفندق؟" },
  mall: { en: "How far is the nearest mall?", ar: "كم يبعد أقرب مول؟" },
  airport: { en: "How far is the airport?", ar: "كم يبعد المطار؟" },
  dining_nearby: { en: "Where can I eat nearby?", ar: "أين آكل بالقرب من الفندق؟" },
  book: { en: "Show room options", ar: "أرني خيارات الغرف" },
  rooms_view: { en: "Show rooms with a view", ar: "أرني الغرف بإطلالة" },
  rooms_connecting: { en: "Are there connecting rooms?", ar: "هل توجد غرف متصلة؟" },
  price: { en: "What is the total price?", ar: "ما السعر الإجمالي؟" },
  cheapest_refundable: { en: "What is the cheapest refundable rate?", ar: "ما أرخص سعر قابل للاسترداد؟" },
  cancellation: { en: "Can I cancel for free?", ar: "هل الإلغاء مجاني؟" },
  breakfast: { en: "Is breakfast included?", ar: "هل الإفطار مشمول؟" },
  cheaper_dates: { en: "Are other dates cheaper?", ar: "هل هناك تواريخ أرخص؟" },
  payment: { en: "How can I pay?", ar: "ما طرق الدفع المتاحة؟" },
  checkin: { en: "What time is check-in?", ar: "ما وقت تسجيل الوصول؟" },
  children: { en: "What is the policy for children?", ar: "ما سياسة الأطفال؟" },
  policies: { en: "What are the hotel policies?", ar: "ما سياسات الفندق؟" },
  amenities: { en: "What facilities are there?", ar: "ما المرافق المتوفرة؟" },
  pool: { en: "What is the pool like?", ar: "كيف هو المسبح؟" },
  spa: { en: "Is there a spa?", ar: "هل يوجد سبا؟" },
  gym: { en: "Is there a gym?", ar: "هل يوجد نادٍ رياضي؟" },
  dining_onsite: { en: "What restaurants are in the hotel?", ar: "ما مطاعم الفندق؟" },
  muslim_fit: { en: "Is it Muslim friendly?", ar: "هل هو ملائم للمسلمين؟" },
  halal: { en: "Are halal options available?", ar: "هل تتوفر خيارات حلال؟" },
  prayer: { en: "Are there prayer facilities?", ar: "هل توجد مرافق للصلاة؟" },
  vibe: { en: "Is there a bar or nightlife?", ar: "هل يوجد بار أو حياة ليلية؟" },
};

// Advance CTA label (kept an action, not a question — HANDOFF item 15B).
const ADVANCE_LABEL = {
  rooms: { en: "Book now", ar: "احجز الآن" },
  other: { en: "See rooms & prices", ar: "شاهد الغرف والأسعار" },
};

// Chrome/label strings inside the chat widgets. Kept here (not inline in the
// renderers) so nothing ships English-only when the prototype runs in Arabic.
// Access via cs(key) in app.js.
const CHAT_STRINGS = {
  swipeMore: { en: "swipe for more", ar: "اسحب للمزيد" },
  recentReviews: { en: "Recent reviews from guests", ar: "أحدث تقييمات الضيوف" },
  overall: { en: "overall", ar: "إجمالي" },
  minShort: { en: "min", ar: "د" },
  guestsOnLocation: { en: "What guests say about the location", ar: "ما يقوله الضيوف عن الموقع" },
  // Carries the score in the sentence, so the location rail needs one heading
  // row instead of a "what guests say" line plus a separate rail title.
  guestsRatedLocation: { en: "Guests have rated location", ar: "قيّم الضيوف الموقع" },
  close: { en: "Close", ar: "إغلاق" },
  premium: { en: "Premium", ar: "مميزة" },
  standardAmenities: { en: "Standard amenities", ar: "مرافق أساسية" },
  // Category names matching the hotel's own Amenities section, keyed by the
  // `group` field on each standard amenity.
  amenityGroups: {
    frontDesk: { en: "Front desk services", ar: "خدمات الاستقبال" },
    parking: { en: "Parking & transportation", ar: "المواقف والتنقل" },
    accessibility: { en: "Accessibility", ar: "إمكانية الوصول" },
    general: { en: "General", ar: "عام" },
    wellness: { en: "Beauty & wellness", ar: "الجمال والعافية" },
    family: { en: "Family friendly", ar: "مناسب للعائلات" },
    dining: { en: "Food & drink", ar: "الطعام والشراب" },
  },
  whatsHere: { en: "What's here", ar: "ما يتوفر" },
  worthKnowing: { en: "Worth knowing", ar: "جدير بالمعرفة" },
  tapDateToSwitch: { en: "tap a date to switch · prices indicative until checked", ar: "اضغط تاريخاً للتبديل · الأسعار تقديرية حتى التحقق" },
  onlyCheaperShown: { en: "only dates cheaper than yours are shown", ar: "تُعرض فقط التواريخ الأرخص من تواريخك" },
  noCheaperDates: {
    en: "No cheaper dates found nearby for this room right now — your current dates are already the best price.",
    ar: "لا توجد تواريخ أرخص قريبة لهذه الغرفة حالياً — تواريخك الحالية هي الأفضل سعراً.",
  },
  yourDates: { en: "Your dates", ar: "تواريخك" },
  save: { en: "Save", ar: "وفّر" },
  nights: { en: "nights", ar: "ليالٍ" },
  roomRate: { en: "Room rate", ar: "سعر الغرفة" },
  refundableDeposit: { en: "Refundable deposit", ar: "تأمين قابل للاسترداد" },
  tourismFee: { en: "Tourism fee", ar: "رسوم السياحة" },
  total: { en: "Total", ar: "الإجمالي" },
  beds: { en: "Beds", ar: "الأسرّة" },
  size: { en: "Size", ar: "المساحة" },
  sleeps: { en: "Sleeps", ar: "يستوعب" },
  sleepsInline: { en: "sleeps", ar: "يستوعب" },
  fitsInline: { en: "fits", ar: "يتسع لـ" },
  connecting: { en: "Connecting", ar: "غرف متصلة" },
  connectingInline: { en: "connecting", ar: "متصلة" },
  cancellation: { en: "Cancellation", ar: "الإلغاء" },
  available: { en: "available", ar: "متاح" },
  notAvailable: { en: "no", ar: "لا" },
  freeCancel: { en: "free", ar: "مجاني" },
  nonRefundable: { en: "non-refundable", ar: "غير قابل للاسترداد" },
  bookNow: { en: "Book now", ar: "احجز الآن" },
  ofRooms: { en: "rooms", ar: "غرف" },
  ofWord: { en: "of", ar: "من" },
  noRoomMatch: { en: "No room types on file match that for these dates.", ar: "لا توجد أنواع غرف مسجلة تطابق ذلك لهذه التواريخ." },
  recommended: { en: "RECOMMENDED FOR YOU", ar: "موصى بها لك" },
  topPick: { en: "Our top pick for your dates", ar: "أفضل خيار لتواريخك" },
  seeMoreRooms: { en: "See more rooms", ar: "عرض غرف أخرى" },
  contextOpener: {
    en: (n) => `Since you're booking ${n} nights for 2 guests, here's what I can help with — I'll only ask what your booking doesn't already tell me.`,
    ar: (n) => `بما أنك تحجز ${n} ليالٍ لضيفين، هذا ما يمكنني المساعدة به — ولن أسأل إلا عمّا لا يوضحه حجزك.`,
  },
};

const THEME_INTENTS = {};
INTENTS.forEach((i) => {
  (THEME_INTENTS[i.theme] = THEME_INTENTS[i.theme] || []).push(i.id);
});

// A keyword must START at a word boundary. Stems still match ("amenit" hits
// "amenities") but false substring hits die — "is the pool heated" used to
// route to dining_nearby because "eat" sits inside "heated". Priority ordering
// cannot fix that class of bug; only boundary matching can (HANDOFF item 14A).
// Arabic has to be normalised before it can be matched, because people type the
// same word several ways: with or without diacritics, with any of the alef
// forms, ta-marbuta vs ha, and alef-maqsura vs ya. Without this, "المسبَح" and
// "المسبح" and "مسبح" are three different strings and only one of them hits.
function normalizeAr(s) {
  return s
    .replace(/[ً-ٰٟ]/g, "")            // harakat / tanween / sukun
    .replace(/ـ/g, "")                            // tatweel ـ
    .replace(/[آأإا]/g, "ا")  // آ أ إ ا -> ا
    .replace(/ى/g, "ي")                      // ى -> ي
    .replace(/ة/g, "ه")                      // ة -> ه
    .replace(/ؤ/g, "و");                     // ؤ -> و
}

const AR_RANGE = "\\u0600-\\u06FF";

function kwHit(q, k) {
  const nq = normalizeAr(q.toLowerCase());
  const nk = normalizeAr(k.toLowerCase());
  const e = nk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  if (new RegExp("[" + AR_RANGE + "]").test(nk)) {
    // `\b` and `[^a-z0-9]` are ASCII-only, so the English boundary rule treats
    // every Arabic letter as a boundary — which turns every keyword into a bare
    // substring match, the exact class of bug that priority ordering cannot fix
    // (see ENGINEERING-NOTES, the `friendly` keyword).
    //
    // So: require a real word boundary, but allow the clitics Arabic writes
    // joined to the front of a word — the definite article ال, and the
    // conjunction/preposition letters و ف ب ك ل that can precede it. That makes
    // "والمسبح" and "بالمسبح" hit "مسبح" while "استحمام" still cannot.
    //
    // The `لل` alternative is not redundant: when the preposition ل meets the
    // article ال, the article's alef is dropped in writing, so "for the
    // children" is "للاطفال", not "لالاطفال". Without it, every ل-prefixed
    // definite noun fell through to the soft redirect.
    return new RegExp("(^|[^" + AR_RANGE + "])(?:[وف]?لل|[وفبكل]?ال|[وفبل])?" + e).test(nq);
  }
  return new RegExp("(^|[^a-z0-9])" + e).test(nq);
}

function matchFreeText(query) {
  const q = query.toLowerCase();
  const ordered = [
    ...PRIORITY.map((id) => INTENT_BY_ID[id]).filter(Boolean),
    ...INTENTS.filter((i) => !PRIORITY.includes(i.id)),
  ];
  for (const it of ordered) {
    if (it.kw.some((k) => kwHit(q, k))) return it.id;
  }
  return null;
}

// Soft redirect: leads with something useful rather than a bare "not found".
// Used for free-text misses and for any intent a hotel can't answer.
function softRedirect(hotel, missedQuery) {
  return {
    intent: "soft_redirect", theme: null, kind: "soft_redirect", source: "none", missedQuery,
    text: missedQuery
      ? "I didn't find specifics on that, but here's what guests found most useful about this stay:"
      : "Here's what guests found most useful about this stay:",
    widget: { reviews: topReviewsFor(hotel, "overall", 3) },
  };
}

// Resolves an intent id to a full response object for a hotel. Any intent
// whose answer() needs record fields this hotel lacks falls back to the soft
// redirect rather than rendering a broken or invented answer.
function resolveIntent(hotel, intentId, lang) {
  const intent = INTENT_BY_ID[intentId];
  if (!intent) return softRedirect(hotel, null);
  try {
    const ans = intent.answer(hotel, lang || "en");
    return { intent: intent.id, theme: intent.theme, widget: ans.widget || {}, ...ans };
  } catch (e) {
    return softRedirect(hotel, null);
  }
}

function topReviewsFor(hotel, topic, count) {
  const all = hotel.reviews || [];
  if (!topic || topic === "overall") return all.slice(0, count || 3);
  const withTopic = all.filter((r) => r.topics && r.topics.includes(topic));
  const rest = all.filter((r) => !withTopic.includes(r));
  return [...withTopic, ...rest].slice(0, count || 3);
}

// Distances are authored as either "4.6 km" or "350 m" — parse the unit, or a
// sub-kilometre walk-up landmark reads as hundreds of kilometres away.
// Builds the amenities opener from the record so the sentence names what is
// actually there — "2 swimming pools, spa & wellness centre, 6 restaurants,
// bar" rather than a generic promise. Comma-joined with no trailing "and":
// the labels are noun phrases of mixed shape ("Bar", "6 restaurants"), and
// gluing an article onto them generically reads worse than a plain list.
// Reads the record directly rather than app.js's amenityItems(), because
// data.js loads first and audit.js evaluates it on its own.
// The authored Arabic uses Arabic-Indic digits ("٦ مطاعم", "١٠ سبتمبر"), so a
// Western-digit count in the same sentence reads as a different voice.
function arNum(n) {
  return String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
}

function amenityOpener(h, lang) {
  const premium = h.amenitiesPremium || [];
  const standardCount = (h.amenitiesStandard || []).length;
  const lead = lang === "ar" ? "مجهّز جيداً" : "Well equipped";

  if (!premium.length) {
    return lang === "ar" ? `${lead} — إليك المرافق المتوفرة.` : `${lead} — here's what the property offers.`;
  }

  const names = premium.map((a) => {
    const n = a.label[lang];
    // Only English needs case-folding; Arabic has no letter case.
    return lang === "ar" ? n : n.charAt(0).toLowerCase() + n.slice(1);
  });
  const list = lang === "ar" ? names.join("، ") : names.join(", ");
  const tail = standardCount
    ? lang === "ar"
      ? ` بالإضافة إلى ${arNum(standardCount)} من المرافق الأساسية.`
      : ` Plus ${standardCount} standard amenities.`
    : "";
  return `${lead} — ${list}.${tail}`;
}

function distanceKm(distStr) {
  const n = parseFloat(distStr) || 0;
  return /\bm\b/i.test(distStr) && !/km/i.test(distStr) ? n / 1000 : n;
}

// Distance units read natively in Arabic ("كم" / "م") while the stored value
// stays a single canonical string like "0.8 km".
function distLabel(distStr, lang) {
  if (lang !== "ar") return distStr;
  return String(distStr).replace(/\bkm\b/i, "كم").replace(/(\d)\s*m\b/i, "$1 م");
}

function driveMinutes(distStr) {
  return Math.max(2, Math.round(distanceKm(distStr) * 3));
}

// A rate is refundable only if a tag positively says so. Note the negative
// lookahead: a naive /refundable/ also matches "Non-refundable", which would
// wrongly advertise free cancellation on a non-refundable rate.
// Always tested against the ENGLISH tags, whatever the display language.
// The regex only knows English, so reading rate.tags.ar made every rate look
// non-refundable in Arabic — and cheapestRefundable() silently falls back to
// "all rates" when nothing matches, so an Arabic participant could be told
// "lowest refundable rate" above a rate that is not refundable. That is the
// confidently-wrong policy claim DECISIONS.md calls the worst failure mode.
// The tag arrays are parallel, so the English one is the canonical semantics.
// `lang` is kept because callers pass it and may need it if the tags diverge.
function isRefundableRate(rate, lang) {
  const tags = (rate.tags && (rate.tags.en || rate.tags[lang])) || [];
  return tags.some((tg) => /free cancellation|(?<!non-)\brefundable/i.test(tg));
}

// Generic amenity icon grid shown on the booking card (icon key resolved in app.js).
const BOOKING_AMENITIES = [
  { icon: "wifi", label: { en: "Free Wi-Fi", ar: "واي فاي مجاني" } },
  { icon: "coffee", label: { en: "Nespresso machine", ar: "آلة نسبريسو" } },
  { icon: "droplet", label: { en: "Rainfall shower", ar: "دش استوائي" } },
  { icon: "sparkle", label: { en: "Smart room controls", ar: "تحكم ذكي بالغرفة" } },
];
