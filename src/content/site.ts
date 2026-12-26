/**
 * Sanadiqi: the store's introduction site. All copy and settings live here.
 * Values marked CONFIRM are placeholders until the company sends the real ones.
 */

export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Where "Shop now" goes. CONFIRM: the real store address. */
export const STORE_URL = process.env.NEXT_PUBLIC_STORE_URL ?? "https://store.sanadiqi.com";

export const CONTACT = {
  email: "info@sanadiqi.com",
  /** CONFIRM: international format without + or spaces, e.g. "9627XXXXXXXX". Empty hides it. */
  phone: "",
  whatsapp: "",
  /** CONFIRM: full profile URLs. Empty entries are hidden. */
  social: {
    instagram: "",
    facebook: "",
    tiktok: "",
    x: "",
  },
};

/** CONFIRM: delivery, payment and returns facts used on the home page and in the terms. */
export const POLICY = {
  returnDays: 7,
};

/** Brand colours, exactly as in "Sanadiqi Brand Kit/08 Colors". The CSS tokens are in src/app/globals.css. */
export const BRAND = {
  green: "#176449",
  orange: "#F17B27",
  cream: "#F6F0E7",
  forest: "#0E3B2B",
  charcoal: "#2B2B2B",
  white: "#FFFFFF",
};

export type StageId = "browse" | "checkout" | "pack" | "road" | "door" | "exchange";

/** CONFIRM: product sections and their store links (path is appended to STORE_URL). */
export const CATEGORIES: { id: string; path: string; ar: string; en: string; arNote: string; enNote: string }[] = [
  { id: "home", path: "/collections/home", ar: "البيت والمطبخ", en: "Home & kitchen", arNote: "كل ما يحتاجه بيتك", enNote: "Everything your home needs" },
  { id: "care", path: "/collections/care", ar: "العناية والجمال", en: "Care & beauty", arNote: "لك ولإطلالتك", enNote: "For you and your look" },
  { id: "kids", path: "/collections/kids", ar: "الأطفال والألعاب", en: "Kids & toys", arNote: "فرحة الصغار", enNote: "Joy for the little ones" },
  { id: "gifts", path: "/collections/gifts", ar: "الهدايا والمناسبات", en: "Gifts & occasions", arNote: "صندوق يفرّح من تحب", enNote: "A box for someone you love" },
  { id: "tech", path: "/collections/electronics", ar: "الإلكترونيات والإكسسوارات", en: "Electronics & accessories", arNote: "أجهزة وإضافات يومية", enNote: "Everyday gadgets and add-ons" },
  { id: "pantry", path: "/collections/pantry", ar: "المواد الغذائية والسناكات", en: "Pantry & snacks", arNote: "لمطبخك ولسهراتك", enNote: "For your kitchen and nights in" },
];

export const storeLink = (path = "") => `${STORE_URL.replace(/\/$/, "")}${path}`;

const ar = {
  dir: "rtl" as "rtl" | "ltr",
  name: "صناديقي",
  shop: "تسوّق الآن",
  nav: { home: "الرئيسية", about: "من نحن", contact: "تواصل معنا", privacy: "سياسة الخصوصية", terms: "الشروط والإرجاع" },
  langSwitch: "English",
  skip: "تخطَّ إلى المحتوى",
  menu: "القائمة",
  close: "إغلاق",
  theme: { toDark: "الوضع الداكن", toLight: "الوضع الفاتح" },
  home: {
    kicker: "متجرك الإلكتروني",
    title: "كل اللي بتحتاجه بصندوق واحد",
    titleA: "كل اللي بتحتاجه",
    titleB: "بصندوق واحد",
    sub: "تسوّق بسهولة، واحنا بنوصّلك طلبك لباب البيت.",
    secondary: "كيف نوصلك؟",
    chips: ["توصيل لباب البيت", "دفع مريح", "استبدال سهل"],
    catsKicker: "أقسام المتجر",
    catsTitle: "تسوّق حسب القسم",
    catsLead: "اختر القسم وانتقل مباشرة إلى منتجاته في المتجر.",
    catCta: "تسوّق القسم",
    stepsKicker: "بثلاث خطوات",
    stepsTitle: "من الشاشة إلى باب بيتك",
    steps: [
      { title: "اختر منتجاتك", text: "تصفح الأقسام وأضف ما تحب إلى السلة." },
      { title: "اطلب بضغطة", text: "أكّد العنوان وطريقة الدفع وأرسل الطلب." },
      { title: "استلم صندوقك", text: "نجهّز طلبك ونوصله إلى بابك." },
    ],
    promiseKicker: "قبل ما تطلب",
    promiseTitle: "التوصيل والدفع والاستبدال",
    promise: [
      { id: "delivery", title: "التوصيل", text: "نوصل طلبك إلى باب بيتك، ونبلغك بموعد الوصول قبلها." },
      { id: "payment", title: "الدفع", text: "ادفع بالطريقة التي تناسبك عند إتمام الطلب." },
      { id: "returns", title: "الاستبدال والإرجاع", text: "إذا لم يناسبك المنتج، استبدله أو أرجعه خلال {days} أيام من الاستلام." },
    ],
    promiseMore: "اقرأ الشروط كاملة",
    ctaTitle: "جاهز تفتح صندوقك؟",
    ctaText: "منتجاتك بانتظارك في المتجر، والفرحة توصلك لباب البيت.",
  },
  journey: {
    kicker: "رحلة صندوقك",
    title: "صندوق واحد، ست محطات، وفرحة على الباب.",
    sub: "انزل مع الصفحة وتابع طلبك من أول ضغطة لحد ما يوصلك:",
    stages: [
      { id: "browse", t: "تختار منتجاتك", d: "تتصفح الأقسام وتضيف ما يعجبك إلى السلة بضغطة." },
      { id: "checkout", t: "تطلب بضغطة", d: "تكتب عنوانك وتختار طريقة الدفع، ويتأكد طلبك فوراً." },
      { id: "pack", t: "نجهّز صندوقك", d: "نجمع منتجاتك ونتأكد منها ونغلّفها بعناية كأنها هدية." },
      { id: "road", t: "في الطريق إليك", d: "ينطلق صندوقك إلى عنوانك، ونبلغك بموعد الوصول قبلها." },
      { id: "door", t: "يصلك إلى بابك", d: "تستلم صندوقك وتفتحه. هنا تبدأ الفرحة." },
      { id: "exchange", t: "وإذا ما ناسبك؟", d: "تستبدله أو ترجعه خلال {days} أيام من الاستلام، بلا تعقيد." },
    ],
    screens: {
      browse: { title: "المتجر", add: "أضف", added: "في السلة", cart: "السلة" },
      checkout: { title: "إتمام الطلب", rows: ["عنوان التوصيل", "رقم الهاتف", "طريقة الدفع"], cta: "أكّد الطلب", done: "تم تأكيد طلبك" },
      pack: { title: "نجهّز صندوقك", items: ["نجمع المنتجات", "نتأكد من كل قطعة", "نغلّف بعناية", "نغلق الصندوق"] },
      road: { title: "في الطريق", msg: "صندوقك في الطريق إليك، وسنتواصل معك قبل الوصول.", steps: ["خرج من المستودع", "في الطريق", "قريب منك"] },
      door: { title: "وصل!", note: "تم التسليم", open: "افتح صندوقك" },
      exchange: { title: "استبدال أو إرجاع", within: "خلال {days} أيام", swap: "استبدال", back: "إرجاع", status: "استلمنا طلبك وسنتواصل معك" },
    },
  },
  about: {
    kicker: "من نحن",
    title: "نجمع لك ما تحتاجه في صندوق واحد",
    lead: "صناديقي متجر إلكتروني يجمع لك احتياجاتك في مكان واحد، ويوصلها إلى بابك في صندوق يفرحك.",
    body: [
      "بدأت صناديقي بفكرة بسيطة: أن يكون التسوّق أسهل، وأن يصل الطلب كما تتوقعه، وأن يكون الاستبدال بلا تعقيد.",
      "نختار منتجاتنا بعناية، ونجهّز كل طلب كأنه هدية، ونبقى قريبين منك قبل الطلب وبعده.",
    ],
    valuesTitle: "موثوق، سريع، قريب",
    /* The three brand values and the logo story come from the brand guidelines (pages 3 and 4). */
    values: [
      { title: "موثوق", text: "كل طلب نتعامل معه بعناية، من لحظة الدفع حتى التسليم." },
      { title: "سريع", text: "تسوّق سلس وسريع، وتوصيل على الموعد." },
      { title: "قريب", text: "علامة بسيطة ودافئة، تحكي لغة زبائنها." },
    ],
    logoKicker: "قصة الشعار",
    logoTitle: "ثلاث أفكار بشكل واحد بسيط",
    logoIdeas: [
      { id: "box", title: "الصندوق", text: "صندوق بزاوية ثلاثية الأبعاد: الطرد الذي يصير إليه كل طلب." },
      { id: "s", title: "حرف الـ S", text: "وجوه الصندوق مقصوصة لترسم أول حرف من Sanadiqi." },
      { id: "orbit", title: "المدار", text: "مدار متحرّك يرمز للسرعة والوصول والتوصيل." },
    ],
  },
  contact: {
    kicker: "تواصل معنا",
    title: "يسعدنا أن نسمع منك",
    lead: "سؤال عن طلب، أو عن منتج، أو اقتراح؟ راسلنا وسنرد عليك في أقرب وقت.",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    whatsapp: "واتساب",
    whatsappCta: "راسلنا على واتساب",
    social: "تابعنا",
    formTitle: "أرسل رسالة",
    fields: { name: "الاسم", email: "البريد الإلكتروني", phone: "رقم الهاتف (اختياري)", message: "رسالتك" },
    send: "إرسال",
    sending: "جارٍ الإرسال…",
    sent: "وصلت رسالتك. سنرد عليك على بريدك قريباً.",
    errors: { email: "اكتب بريداً إلكترونياً صحيحاً.", message: "اكتب رسالتك.", offline: "تعذّر الإرسال. تأكد من الاتصال وحاول مرة أخرى.", server: "تعذّر الإرسال الآن. راسلنا مباشرة على info@sanadiqi.com." },
    required: "مطلوب",
  },
  legal: { updated: "آخر تحديث", date: "١ ديسمبر ٢٠٢٦" },
  footer: {
    about: "كل ما تحتاجه في مكان واحد، يصلك إلى بابك.",
    pages: "الصفحات",
    reach: "تواصل",
    rights: "جميع الحقوق محفوظة",
  },
  notFound: { title: "الصفحة غير موجودة", text: "ربما تغيّر الرابط. ارجع إلى الرئيسية أو ادخل المتجر.", home: "الرئيسية" },
};

export type Dict = typeof ar;

const en: Dict = {
  dir: "ltr",
  name: "Sanadiqi",
  shop: "Shop now",
  nav: { home: "Home", about: "About us", contact: "Contact", privacy: "Privacy policy", terms: "Terms & returns" },
  langSwitch: "العربية",
  skip: "Skip to content",
  menu: "Menu",
  close: "Close",
  theme: { toDark: "Dark mode", toLight: "Light mode" },
  home: {
    kicker: "Your online store",
    title: "Everything you need, in one box",
    titleA: "Everything you need,",
    titleB: "in one box",
    sub: "Shop with ease, and we'll bring your order to your door.",
    secondary: "How we deliver",
    chips: ["Delivered to your door", "Easy payment", "Simple exchanges"],
    catsKicker: "Store sections",
    catsTitle: "Shop by section",
    catsLead: "Pick a section and go straight to its products in the store.",
    catCta: "Shop the section",
    stepsKicker: "In three steps",
    stepsTitle: "From your screen to your door",
    steps: [
      { title: "Pick your products", text: "Browse the sections and add what you like to the cart." },
      { title: "Order in one tap", text: "Confirm your address and how you pay, then place the order." },
      { title: "Receive your box", text: "We prepare your order and bring it to your door." },
    ],
    promiseKicker: "Before you order",
    promiseTitle: "Delivery, payment and exchanges",
    promise: [
      { id: "delivery", title: "Delivery", text: "We bring your order to your door and let you know before we arrive." },
      { id: "payment", title: "Payment", text: "Pay the way that suits you when you check out." },
      { id: "returns", title: "Exchanges and returns", text: "Not right for you? Exchange or return it within {days} days of delivery." },
    ],
    promiseMore: "Read the full terms",
    ctaTitle: "Ready to open your box?",
    ctaText: "Your products are waiting in the store, and the joy comes to your door.",
  },
  journey: {
    kicker: "Your box's journey",
    title: "One box, six stops, one happy doorstep.",
    sub: "Scroll and follow your order from the first tap to your door:",
    stages: [
      { id: "browse", t: "You pick your products", d: "Browse the sections and add what you like to the cart in one tap." },
      { id: "checkout", t: "You order in one tap", d: "Enter your address, choose how to pay, and your order is confirmed right away." },
      { id: "pack", t: "We pack your box", d: "We gather your products, check them and wrap them with care, like a gift." },
      { id: "road", t: "On its way to you", d: "Your box heads to your address, and we let you know before it arrives." },
      { id: "door", t: "At your door", d: "You receive your box and open it. That is where the joy starts." },
      { id: "exchange", t: "Not quite right?", d: "Exchange or return it within {days} days of delivery, no fuss." },
    ],
    screens: {
      browse: { title: "Store", add: "Add", added: "In cart", cart: "Cart" },
      checkout: { title: "Checkout", rows: ["Delivery address", "Phone number", "Payment method"], cta: "Confirm order", done: "Your order is confirmed" },
      pack: { title: "Packing your box", items: ["Gather the products", "Check every item", "Wrap with care", "Close the box"] },
      road: { title: "On the way", msg: "Your box is on its way. We will contact you before we arrive.", steps: ["Left the warehouse", "On the road", "Nearly there"] },
      door: { title: "Delivered!", note: "Handed over", open: "Open your box" },
      exchange: { title: "Exchange or return", within: "Within {days} days", swap: "Exchange", back: "Return", status: "We got your request and will be in touch" },
    },
  },
  about: {
    kicker: "About us",
    title: "Everything you need, in one box",
    lead: "Sanadiqi is an online store that brings what you need together in one place and delivers it to your door, in a box that makes you smile.",
    body: [
      "Sanadiqi started with a simple idea: shopping should be easy, orders should arrive as you expect, and exchanges should be painless.",
      "We choose our products carefully, pack every order like a gift, and stay close to you before and after you order.",
    ],
    valuesTitle: "Reliable, fast, friendly",
    values: [
      { title: "Reliable", text: "Every order handled with care, from checkout to delivery." },
      { title: "Fast", text: "Quick, smooth shopping and on-time delivery." },
      { title: "Friendly", text: "A warm, simple brand that speaks the customer's language." },
    ],
    logoKicker: "The logo",
    logoTitle: "Three ideas, one simple symbol",
    logoIdeas: [
      { id: "box", title: "The box", text: "An isometric box: the parcel every order becomes." },
      { id: "s", title: "The letter S", text: "Its faces are cut to draw the S of Sanadiqi." },
      { id: "orbit", title: "The orbit", text: "A moving orbit for speed, reach and delivery." },
    ],
  },
  contact: {
    kicker: "Contact us",
    title: "We would love to hear from you",
    lead: "A question about an order, a product or an idea? Write to us and we will reply as soon as we can.",
    email: "E-mail",
    phone: "Phone",
    whatsapp: "WhatsApp",
    whatsappCta: "Message us on WhatsApp",
    social: "Follow us",
    formTitle: "Send a message",
    fields: { name: "Name", email: "E-mail", phone: "Phone (optional)", message: "Your message" },
    send: "Send",
    sending: "Sending…",
    sent: "Your message arrived. We will reply to your e-mail soon.",
    errors: { email: "Please enter a valid e-mail address.", message: "Please write your message.", offline: "Could not send. Check your connection and try again.", server: "Could not send right now. E-mail us at info@sanadiqi.com." },
    required: "required",
  },
  legal: { updated: "Last updated", date: "1 December 2026" },
  footer: {
    about: "Everything you need in one place, delivered to your door.",
    pages: "Pages",
    reach: "Reach us",
    rights: "All rights reserved",
  },
  notFound: { title: "Page not found", text: "The link may have changed. Go back home or visit the store.", home: "Home" },
};

export const dict: Record<Locale, Dict> = { ar, en };

export const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

export const NAV_ITEMS = [
  { key: "home", href: "" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

const SOCIAL_LABELS: Record<string, { ar: string; en: string }> = {
  instagram: { ar: "انستغرام", en: "Instagram" },
  facebook: { ar: "فيسبوك", en: "Facebook" },
  tiktok: { ar: "تيك توك", en: "TikTok" },
  x: { ar: "إكس", en: "X" },
};

/** Social profiles that have a URL, labelled in the page language. */
export function socialLinks(lang: Locale) {
  return Object.entries(CONTACT.social)
    .filter(([, url]) => !!url)
    .map(([k, url]) => ({ key: k, url, label: SOCIAL_LABELS[k]?.[lang] ?? k }));
}

