/**
 * All copy for the Sanadiqi landing page, in Arabic and English.
 *
 * TO CONFIRM WITH THE TEAM before launch: the feature list, the links below,
 * and anything that reads like a promise. Nothing here quotes numbers, prices
 * or customers on purpose: add real ones only when they are real.
 */

export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Where "Install on Shopify" goes: the app's Shopify App Store listing (placeholder until it is live). */
export const SHOPIFY_APP_URL = "https://apps.shopify.com/";
/** Where a merchant continues after installing (the Sanadiqi app itself). */
export const APP_URL = "https://apps.shopify.com/";
/** Optional contact; leave empty strings to hide them. */
export const CONTACT = { email: "", whatsapp: "" };

export const brand = {
  ink: "#0F4C5C",
  teal: "#2C7A7B",
  tealLight: "#4FA3A2",
  orange: "#E36414",
  orangeDark: "#B84E0C",
  orangeLight: "#F4A261",
  cream: "#FFF7ED",
  sand: "#E8D9C5",
  sandDark: "#C9B79E",
};

export type StageId = "order" | "stock" | "pack" | "courier" | "road" | "cash";

export const dict = {
  ar: {
    dir: "rtl",
    name: "صناديقي",
    other: "English",
    nav: { journey: "رحلة الطلب", features: "المزايا", dashboard: "لوحة التحكم", shopify: "الربط مع شوبيفاي", faq: "أسئلة" },
    install: "ثبّت على شوبيفاي",
    how: "شوف كيف بيشتغل",
    welcome: {
      hi: "أهلاً فيك من شوبيفاي",
      line: "متجرك {shop} صار على بُعد خطوة من صناديقي. كمّل الإعداد وخلّي أول طلب يمشي لحاله.",
      cta: "كمّل الإعداد",
    },
    hero: {
      kicker: "نظام توصيل وعمليات للتجارة الإلكترونية",
      title: ["طلبات متجرك،", "من الكبسة", "لباب الزبون."],
      sub: "صناديقي بيجمع الطلبات والمخزون والتغليف والمناديب والتحصيل بنظام واحد، مربوط مع متجرك على شوبيفاي. انت بع، والباقي علينا.",
      drop: "اطلب صندوق",
      orders: "طلب اليوم",
      cards: {
        order: "طلب جديد #1042",
        orderSub: "٣ قطع · عمّان",
        courier: "المندوب بالطريق",
        courierSub: "بيوصل خلال ١٢ دقيقة",
        cash: "تم التحصيل",
        cashSub: "24.500 د.أ",
      },
    },
    strip: ["طلبات", "مخزون", "تغليف", "مناديب", "تتبّع", "تحصيل", "مرتجعات", "تقارير"],
    journey: {
      kicker: "رحلة الطلب",
      title: "صندوق واحد، ست محطات، ولا ورقة.",
      sub: "انزل شوي وشوف شو بصير للطلب من لحظة ما الزبون يكبس «اشتري»:",
      stages: [
        { id: "order", t: "الطلب بيوصل لحاله", d: "أول ما الزبون يطلب من متجرك على شوبيفاي، الطلب بيظهر بصناديقي بكل تفاصيله. ما في نسخ ولصق." },
        { id: "stock", t: "المخزون بيتحدّث", d: "الكميات بتنقص من المستودع الصح، وبتعرف شو قرّب يخلص قبل ما يخلص." },
        { id: "pack", t: "التجهيز والتغليف", d: "قائمة تجهيز واضحة لكل طلب، وملصق شحن جاهز للطباعة. الصندوق بيتسكّر صح من أول مرة." },
        { id: "courier", t: "المندوب المناسب", d: "وزّع الطلبات على مناديبك أو شركات التوصيل حسب المنطقة، بكبسة." },
        { id: "road", t: "الزبون بيتابع", d: "رابط تتبّع للزبون بيعرف منه وين طلبه، فبتخف رسائل «وين صار الطلب؟»." },
        { id: "cash", t: "المصاري بترجع", d: "التحصيل عند الاستلام بيتسجّل لكل مندوب، والتسويات بتطلع واضحة بدون حسابات بالدفتر." },
      ] as { id: StageId; t: string; d: string }[],
      screens: {
        order: { title: "الطلبات", rows: [["#1042", "ليلى م.", "جديد"], ["#1041", "أحمد ع.", "قيد التجهيز"], ["#1040", "سارة ك.", "مع المندوب"]] },
        stock: { title: "المخزون", items: [["صندوق هدايا", 64], ["كوب سيراميك", 18], ["شمعة معطّرة", 7]] },
        pack: { title: "قائمة التجهيز #1042", items: ["كوب سيراميك × ٢", "شمعة معطّرة × ١", "كرت إهداء"] },
        courier: { title: "التوزيع", zones: [["عمّان الغربية", "خالد"], ["عمّان الشرقية", "رامي"], ["الزرقاء", "شركة توصيل"]] },
        road: { title: "تتبّع الطلب #1042", steps: ["تم التجهيز", "استلمه المندوب", "بالطريق إليك"] },
        cash: { title: "التحصيل اليوم", rows: [["خالد", "142.000"], ["رامي", "96.500"], ["شركة توصيل", "210.250"]] },
      },
    },
    features: {
      kicker: "المزايا",
      title: "كل إشي بيصير بعد «اشتري»، بمكان واحد.",
      items: [
        { k: "sync", t: "مربوط مع شوبيفاي", d: "الطلبات والمنتجات بتنسحب تلقائياً من متجرك." },
        { k: "stock", t: "مخزون ومستودعات", d: "كميات دقيقة بأكثر من مستودع، مع تنبيه قبل ما يخلص الصنف." },
        { k: "pack", t: "تجهيز وتغليف", d: "قوائم تجهيز وملصقات شحن جاهزة للطباعة." },
        { k: "courier", t: "مناديب وشركات توصيل", d: "وزّع حسب المنطقة وتابع كل مندوب شو معه." },
        { k: "track", t: "تتبّع للزبون", d: "رابط بيطمّن الزبون وبيريّح خدمة العملاء." },
        { k: "cash", t: "تحصيل وتسويات", d: "الدفع عند الاستلام محسوب لكل مندوب ولكل يوم." },
        { k: "returns", t: "مرتجعات", d: "المرتجع بيرجع للمخزون ومسجّل سببه." },
        { k: "reports", t: "تقارير", d: "شو انباع، شو رجع، ووين المصاري، بنظرة وحدة." },
        { k: "team", t: "صلاحيات الفريق", d: "كل واحد بشوف الشغل اللي إله: مستودع، مناديب، إدارة." },
      ],
    },
    dashboard: {
      kicker: "لوحة التحكم",
      title: "يومك كله على شاشة وحدة.",
      sub: "الطلبات الجديدة، اللي بالطريق، والمحصّل، بلمحة. عربي من الأساس، ويمين لشمال صح.",
      kpis: [["طلبات اليوم", "128"], ["بالطريق", "47"], ["تم التسليم", "73"], ["محصّل (د.أ)", "1,842"]],
      chart: "الطلبات هذا الأسبوع",
      days: ["سبت", "أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة"],
      live: "مباشر",
      note: "أرقام توضيحية",
    },
    shopify: {
      kicker: "الربط مع شوبيفاي",
      title: "تثبيت بدقيقة، وبعدها بتكمّل عنا.",
      steps: [
        { t: "ثبّت التطبيق", d: "من متجر تطبيقات شوبيفاي، كبسة وحدة." },
        { t: "بتنتقل لصناديقي", d: "بعد التثبيت بتفوت مباشرة على صناديقي وبتكمّل الإعداد: مستودعاتك ومناديبك." },
        { t: "الطلبات بتمشي", d: "من أول طلب، كل إشي بصير بصناديقي." },
      ],
      store: "متجرك على شوبيفاي",
    },
    why: {
      kicker: "ليش صناديقي؟",
      items: [
        { t: "عربي من الأساس", d: "مش ترجمة: الواجهة والتقارير والفواتير بالعربي ومن اليمين لليسار." },
        { t: "مبني لسوقنا", d: "الدفع عند الاستلام، المناديب، والمناطق: هيك بتشتغل التجارة هون." },
        { t: "بسيط بالفعل", d: "فريقك بتعلّمه بيوم، مش بشهر." },
      ],
    },
    faq: {
      kicker: "أسئلة",
      items: [
        { q: "لازم يكون عندي متجر على شوبيفاي؟", a: "صناديقي بيتثبّت من متجر تطبيقات شوبيفاي ومربوط مع متجرك هناك، فهو الطريق الأسهل للبداية." },
        { q: "شو بصير بعد ما أثبّت التطبيق؟", a: "بتنتقل مباشرة لصناديقي وبتكمّل الإعداد: المستودعات، المناديب أو شركات التوصيل، والمناطق." },
        { q: "بقدر أشتغل مع شركة توصيل ومع مناديبي بنفس الوقت؟", a: "الفكرة إنك توزّع كل طلب على الجهة المناسبة حسب المنطقة، وتتابع الكل من نفس المكان." },
        { q: "بيدعم الدفع عند الاستلام؟", a: "أكيد. التحصيل بيتسجّل لكل مندوب، والتسويات بتطلع جاهزة." },
        { q: "الواجهة بالعربي؟", a: "عربي وإنجليزي، والعربي من اليمين لليسار بشكل كامل." },
      ],
    },
    cta: {
      title: "خلّي صناديقك تمشي لحالها.",
      sub: "ثبّت صناديقي على متجرك، وكمّل الإعداد خلال دقائق.",
    },
    footer: { rights: "صناديقي. كل الحقوق محفوظة.", made: "نظام توصيل وعمليات للتجارة الإلكترونية" },
  },
  en: {
    dir: "ltr",
    name: "Sanadiqi",
    other: "العربية",
    nav: { journey: "Order journey", features: "Features", dashboard: "Dashboard", shopify: "Shopify", faq: "FAQ" },
    install: "Install on Shopify",
    how: "See how it works",
    welcome: {
      hi: "Welcome from Shopify",
      line: "Your store {shop} is one step away from Sanadiqi. Finish the setup and let the first order run itself.",
      cta: "Finish setup",
    },
    hero: {
      kicker: "Delivery & operations system for e-commerce",
      title: ["Your store's orders,", "from checkout", "to the doorstep."],
      sub: "Sanadiqi brings orders, stock, packing, couriers and cash collection into one system, connected to your Shopify store. You sell; we handle the rest.",
      drop: "Drop a box",
      orders: "orders today",
      cards: {
        order: "New order #1042",
        orderSub: "3 items · Amman",
        courier: "Courier on the way",
        courierSub: "Arriving in 12 min",
        cash: "Cash collected",
        cashSub: "JOD 24.500",
      },
    },
    strip: ["Orders", "Stock", "Packing", "Couriers", "Tracking", "Cash", "Returns", "Reports"],
    journey: {
      kicker: "Order journey",
      title: "One box, six stops, zero paper.",
      sub: "Scroll and follow an order from the moment a customer taps “Buy”:",
      stages: [
        { id: "order", t: "The order arrives by itself", d: "The moment a customer orders on your Shopify store, the order shows up in Sanadiqi with every detail. No copy-paste." },
        { id: "stock", t: "Stock updates", d: "Quantities come off the right warehouse, and you see what is running low before it runs out." },
        { id: "pack", t: "Pick & pack", d: "A clear picking list for every order and a shipping label ready to print. The box is closed right the first time." },
        { id: "courier", t: "The right courier", d: "Assign orders to your own couriers or delivery companies by area, in one click." },
        { id: "road", t: "The customer follows along", d: "A tracking link tells customers where their order is, so “where is my order?” messages drop." },
        { id: "cash", t: "The money comes back", d: "Cash on delivery is recorded per courier, and settlements come out clear, no notebook maths." },
      ] as { id: StageId; t: string; d: string }[],
      screens: {
        order: { title: "Orders", rows: [["#1042", "Layla M.", "New"], ["#1041", "Ahmad A.", "Packing"], ["#1040", "Sara K.", "With courier"]] },
        stock: { title: "Stock", items: [["Gift box", 64], ["Ceramic mug", 18], ["Scented candle", 7]] },
        pack: { title: "Picking list #1042", items: ["Ceramic mug × 2", "Scented candle × 1", "Gift card"] },
        courier: { title: "Dispatch", zones: [["West Amman", "Khaled"], ["East Amman", "Rami"], ["Zarqa", "Delivery co."]] },
        road: { title: "Tracking #1042", steps: ["Packed", "Picked up", "On the way to you"] },
        cash: { title: "Collected today", rows: [["Khaled", "142.000"], ["Rami", "96.500"], ["Delivery co.", "210.250"]] },
      },
    },
    features: {
      kicker: "Features",
      title: "Everything after “Buy”, in one place.",
      items: [
        { k: "sync", t: "Connected to Shopify", d: "Orders and products sync from your store automatically." },
        { k: "stock", t: "Stock & warehouses", d: "Accurate quantities across warehouses, with a warning before an item runs out." },
        { k: "pack", t: "Pick & pack", d: "Picking lists and shipping labels ready to print." },
        { k: "courier", t: "Couriers & delivery companies", d: "Dispatch by area and see what each courier is carrying." },
        { k: "track", t: "Customer tracking", d: "A link that reassures customers and frees up support." },
        { k: "cash", t: "Cash & settlements", d: "Cash on delivery counted per courier, per day." },
        { k: "returns", t: "Returns", d: "Returned items go back to stock, with the reason recorded." },
        { k: "reports", t: "Reports", d: "What sold, what came back and where the money is, at a glance." },
        { k: "team", t: "Team roles", d: "Everyone sees their own work: warehouse, couriers, management." },
      ],
    },
    dashboard: {
      kicker: "Dashboard",
      title: "Your whole day on one screen.",
      sub: "New orders, orders on the road and cash collected, at a glance. Arabic-first, right-to-left done right.",
      kpis: [["Orders today", "128"], ["On the road", "47"], ["Delivered", "73"], ["Collected (JOD)", "1,842"]],
      chart: "Orders this week",
      days: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"],
      live: "Live",
      note: "Sample figures",
    },
    shopify: {
      kicker: "Shopify",
      title: "Install in a minute, then carry on with us.",
      steps: [
        { t: "Install the app", d: "From the Shopify App Store, in one click." },
        { t: "You land in Sanadiqi", d: "Right after installing you arrive in Sanadiqi to finish setup: your warehouses and couriers." },
        { t: "Orders start moving", d: "From the first order, everything happens in Sanadiqi." },
      ],
      store: "Your Shopify store",
    },
    why: {
      kicker: "Why Sanadiqi?",
      items: [
        { t: "Arabic from the ground up", d: "Not a translation: screens, reports and invoices in Arabic, right to left." },
        { t: "Built for our market", d: "Cash on delivery, couriers and delivery zones: how commerce works here." },
        { t: "Actually simple", d: "Your team learns it in a day, not a month." },
      ],
    },
    faq: {
      kicker: "FAQ",
      items: [
        { q: "Do I need a Shopify store?", a: "Sanadiqi installs from the Shopify App Store and connects to your store there, so that is the easiest way to start." },
        { q: "What happens after I install?", a: "You are taken straight to Sanadiqi to finish setup: warehouses, couriers or delivery companies, and zones." },
        { q: "Can I use a delivery company and my own couriers together?", a: "That is the idea: send each order to the right party by area and follow them all from one place." },
        { q: "Does it support cash on delivery?", a: "Of course. Cash is recorded per courier and settlements come out ready." },
        { q: "Is the interface in Arabic?", a: "Arabic and English, with Arabic fully right to left." },
      ],
    },
    cta: {
      title: "Let your boxes run themselves.",
      sub: "Install Sanadiqi on your store and finish setup in minutes.",
    },
    footer: { rights: "Sanadiqi. All rights reserved.", made: "Delivery & operations system for e-commerce" },
  },
};

export type Dict = (typeof dict)["ar"];
