/**
 * Privacy policy and terms (ordering, exchanges and returns).
 * DRAFTS: have them reviewed before launch, and adjust them to the store's real
 * delivery areas, payment methods and return window (POLICY.returnDays in site.ts).
 */
import { CONTACT, POLICY, type Locale } from "./site";

export type LegalSection = { id: string; title: string; paras?: string[]; list?: string[] };
export type LegalDoc = { title: string; lead: string; sections: LegalSection[] };

const days = POLICY.returnDays;

export const PRIVACY: Record<Locale, LegalDoc> = {
  ar: {
    title: "سياسة الخصوصية",
    lead: "توضح هذه السياسة البيانات التي نجمعها عندما تزور موقع صناديقي أو تطلب من متجرنا، وكيف نستخدمها ونحميها.",
    sections: [
      {
        id: "collect",
        title: "البيانات التي نجمعها",
        list: [
          "عند مراسلتنا: الاسم والبريد الإلكتروني ورقم الهاتف (إن كتبته) ونص الرسالة.",
          "عند الطلب من المتجر: الاسم ورقم الهاتف وعنوان التوصيل وتفاصيل الطلب.",
          "بيانات تقنية عامة: نوع المتصفح والجهاز وصفحات الزيارة، لتشغيل الموقع وحمايته.",
        ],
      },
      {
        id: "use",
        title: "كيف نستخدم بياناتك",
        list: ["الرد على رسائلك وأسئلتك.", "تجهيز طلبك وتوصيله والتواصل معك بخصوصه.", "معالجة الاستبدال والإرجاع.", "تحسين الموقع والخدمة."],
      },
      {
        id: "share",
        title: "مع من نشارك بياناتك",
        paras: [
          "لا نبيع بياناتك ولا نؤجرها. نشارك فقط ما يلزم لإتمام طلبك مع شركاء التوصيل ومزودي الدفع ومنصة المتجر، وبالقدر الذي يحتاجونه لأداء الخدمة.",
        ],
      },
      {
        id: "protect",
        title: "حماية البيانات ومدة الاحتفاظ بها",
        paras: [
          "نحمي البيانات بإجراءات تقنية وتنظيمية مناسبة، ونحتفظ بها طالما احتجنا إليها لخدمتك أو لالتزاماتنا القانونية، ثم نحذفها.",
        ],
      },
      {
        id: "cookies",
        title: "ملفات تعريف الارتباط",
        paras: ["لا يستخدم هذا الموقع ملفات تعريف ارتباط إعلانية. قد يستخدم المتجر ملفات ضرورية لعمل السلة وإتمام الطلب."],
      },
      {
        id: "rights",
        title: "حقوقك",
        paras: [`يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها في أي وقت بمراسلتنا على ${CONTACT.email}.`],
      },
      {
        id: "changes",
        title: "التعديلات",
        paras: ["قد نحدّث هذه السياسة عند الحاجة، ويظهر تاريخ آخر تحديث أعلى الصفحة."],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    lead: "This policy explains what data we collect when you visit the Sanadiqi website or order from our store, and how we use and protect it.",
    sections: [
      {
        id: "collect",
        title: "What we collect",
        list: [
          "When you write to us: your name, e-mail address, phone number (if you give it) and your message.",
          "When you order from the store: your name, phone number, delivery address and order details.",
          "General technical data: browser, device type and pages visited, to run and protect the site.",
        ],
      },
      {
        id: "use",
        title: "How we use it",
        list: ["To answer your messages and questions.", "To prepare and deliver your order and contact you about it.", "To handle exchanges and returns.", "To improve the site and our service."],
      },
      {
        id: "share",
        title: "Who we share it with",
        paras: [
          "We never sell or rent your data. We share only what is needed to complete your order with our delivery partners, payment providers and the store platform, and only as much as they need to do so.",
        ],
      },
      {
        id: "protect",
        title: "Protection and retention",
        paras: ["We protect data with appropriate technical and organisational measures and keep it only as long as we need it to serve you or to meet legal obligations, then delete it."],
      },
      {
        id: "cookies",
        title: "Cookies",
        paras: ["This website does not use advertising cookies. The store may use essential cookies for the cart and checkout."],
      },
      {
        id: "rights",
        title: "Your rights",
        paras: [`You can ask to see, correct or delete your data at any time by writing to ${CONTACT.email}.`],
      },
      {
        id: "changes",
        title: "Changes",
        paras: ["We may update this policy when needed. The date at the top shows the latest version."],
      },
    ],
  },
};

export const TERMS: Record<Locale, LegalDoc> = {
  ar: {
    title: "الشروط والإرجاع",
    lead: "شروط الطلب من متجر صناديقي، والتوصيل والدفع، والاستبدال والإرجاع.",
    sections: [
      {
        id: "orders",
        title: "الطلب",
        list: [
          "يُعدّ الطلب مؤكداً بعد إتمامه في المتجر ووصول رسالة التأكيد إليك.",
          "نتواصل معك إذا نفد منتج أو تعذّر تجهيزه، ونعرض عليك بديلاً أو استرداد المبلغ.",
        ],
      },
      {
        id: "prices",
        title: "الأسعار والدفع",
        list: [
          "الأسعار المعروضة في المتجر هي المعتمدة وقت الطلب.",
          "تظهر طرق الدفع المتاحة ورسوم التوصيل بوضوح قبل تأكيد الطلب.",
        ],
      },
      {
        id: "delivery",
        title: "التوصيل",
        list: [
          "نوصل الطلب إلى العنوان الذي تكتبه عند الطلب، لذا تأكد من صحته ومن رقم هاتفك.",
          "تظهر المدة المتوقعة للتوصيل عند الطلب، ونبلغك إذا تأخر طلبك لأي سبب.",
        ],
      },
      {
        id: "exchange",
        title: "الاستبدال والإرجاع",
        list: [
          `يمكنك طلب الاستبدال أو الإرجاع خلال ${days} أيام من تاريخ الاستلام.`,
          "يُشترط أن يكون المنتج غير مستخدم، وبحالته الأصلية، مع التغليف والملحقات.",
          "لا يمكن إرجاع المنتجات الشخصية أو الغذائية بعد فتحها، حفاظاً على سلامتك وسلامة غيرك.",
          `لطلب الاستبدال أو الإرجاع راسلنا على ${CONTACT.email} مع رقم الطلب.`,
        ],
      },
      {
        id: "damaged",
        title: "المنتج التالف أو الخاطئ",
        paras: ["إذا وصلك منتج تالف أو غير الذي طلبته، أخبرنا بعد الاستلام مباشرة مع صورة للمنتج، ونستبدله أو نرد لك المبلغ كاملاً على حسابنا."],
      },
      {
        id: "refunds",
        title: "استرداد المبلغ",
        paras: ["بعد استلام المنتج المرتجع وفحصه، نرد المبلغ بطريقة الدفع نفسها أو بالطريقة التي نتفق عليها معك."],
      },
      {
        id: "contact",
        title: "التواصل",
        paras: [`لأي سؤال عن هذه الشروط راسلنا على ${CONTACT.email}.`],
      },
    ],
  },
  en: {
    title: "Terms & returns",
    lead: "The terms for ordering from the Sanadiqi store: delivery, payment, exchanges and returns.",
    sections: [
      {
        id: "orders",
        title: "Orders",
        list: [
          "An order is confirmed once you complete it in the store and receive the confirmation message.",
          "If a product is out of stock or cannot be prepared, we contact you and offer an alternative or a refund.",
        ],
      },
      {
        id: "prices",
        title: "Prices and payment",
        list: ["The prices shown in the store at the time of ordering apply.", "Available payment methods and delivery fees are shown clearly before you confirm your order."],
      },
      {
        id: "delivery",
        title: "Delivery",
        list: [
          "We deliver to the address you enter when ordering, so please check it and your phone number.",
          "The expected delivery time is shown when you order, and we let you know if your order is delayed for any reason.",
        ],
      },
      {
        id: "exchange",
        title: "Exchanges and returns",
        list: [
          `You can ask for an exchange or a return within ${days} days of delivery.`,
          "The product must be unused and in its original condition, with its packaging and accessories.",
          "Personal-care and food products cannot be returned once opened, for your safety and others'.",
          `To request an exchange or return, write to ${CONTACT.email} with your order number.`,
        ],
      },
      {
        id: "damaged",
        title: "Damaged or wrong products",
        paras: ["If a product arrives damaged or is not what you ordered, tell us as soon as it arrives, with a photo, and we will replace it or refund you in full at our cost."],
      },
      {
        id: "refunds",
        title: "Refunds",
        paras: ["Once we receive and check the returned product, we refund you by the same payment method or another method we agree with you."],
      },
      {
        id: "contact",
        title: "Contact",
        paras: [`For any question about these terms, write to ${CONTACT.email}.`],
      },
    ],
  },
};
