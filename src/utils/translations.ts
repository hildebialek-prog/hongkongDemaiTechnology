// Translations for product categories
export const categoryTranslations: Record<
  string,
  Record<string, { name: string; description: string }>
> = {
  "Industrial Machinery": {
    en: {
      name: "Industrial Machinery",
      description: "CNC machines, compressors, motors",
    },
    "zh-CN": {
      name: "工业机械",
      description: "数控机床、压缩机、电机",
    },
    th: {
      name: "เครื่องจักรอุตสาหกรรม",
      description: "เครื่อง CNC, คอมเพรสเซอร์, มอเตอร์",
    },
    ru: {
      name: "Промышленное оборудование",
      description: "Станки с ЧПУ, компрессоры, двигатели",
    },
    ko: {
      name: "산업용 기계",
      description: "CNC 기계, 압축기, 모터",
    },
    it: {
      name: "Macchinari Industriali",
      description: "Macchine CNC, compressori, motori",
    },
    ja: {
      name: "産業機械",
      description: "CNC機械、コンプレッサー、モーター",
    },
  },
  "Industrial Equipment": {
    en: {
      name: "Industrial Equipment",
      description: "Pumps, controllers, workshop tools",
    },
    "zh-CN": {
      name: "工业设备",
      description: "泵、控制器、车间工具",
    },
    th: {
      name: "อุปกรณ์อุตสาหกรรม",
      description: "ปั๊ม, คอนโทรลเลอร์, เครื่องมือในโรงงาน",
    },
    ru: {
      name: "Промышленное оборудование",
      description: "Насосы, контроллеры, инструменты",
    },
    ko: {
      name: "산업용 장비",
      description: "펌프, 컨트롤러, 작업 도구",
    },
    it: {
      name: "Attrezzature Industriali",
      description: "Pompe, controller, utensili da laboratorio",
    },
    ja: {
      name: "産業機器",
      description: "ポンプ、コントローラー、作業工具",
    },
  },
  "Tools & Measuring": {
    en: {
      name: "Tools & Measuring",
      description: "Precision instruments & devices",
    },
    "zh-CN": {
      name: "工具与测量",
      description: "精密仪器和设备",
    },
    th: {
      name: "เครื่องมือและการวัด",
      description: "เครื่องมือและอุปกรณ์ที่มีความแม่นยำ",
    },
    ru: {
      name: "Инструменты и измерения",
      description: "Прецизионные приборы и устройства",
    },
    ko: {
      name: "공구 및 측정",
      description: "정밀 계측기 및 장치",
    },
    it: {
      name: "Utensili e Misurazione",
      description: "Strumenti e dispositivi di precisione",
    },
    ja: {
      name: "工具・測定",
      description: "精密計器・装置",
    },
  },
  "Motors & Components": {
    en: {
      name: "Motors & Components",
      description: "Motors, pumps, parts",
    },
    "zh-CN": {
      name: "电机与组件",
      description: "电机、泵、零件",
    },
    th: {
      name: "มอเตอร์และส่วนประกอบ",
      description: "มอเตอร์, ปั๊ม, ชิ้นส่วน",
    },
    ru: {
      name: "Двигатели и компоненты",
      description: "Двигатели, насосы, детали",
    },
    ko: {
      name: "모터 및 부품",
      description: "모터, 펌프, 부품",
    },
    it: {
      name: "Motori e Componenti",
      description: "Motori, pompe, parti",
    },
    ja: {
      name: "モーター・部品",
      description: "モーター、ポンプ、部品",
    },
  },
  "Electrical Equipment": {
    en: {
      name: "Electrical Equipment",
      description: "Power & network equipment",
    },
    "zh-CN": {
      name: "电气设备",
      description: "电力和网络设备",
    },
    th: {
      name: "อุปกรณ์ไฟฟ้า",
      description: "อุปกรณ์ไฟฟ้าและเครือข่าย",
    },
    ru: {
      name: "Электрооборудование",
      description: "Силовое и сетевое оборудование",
    },
    ko: {
      name: "전기 장비",
      description: "전력 및 네트워크 장비",
    },
    it: {
      name: "Apparecchiature Elettriche",
      description: "Attrezzature elettriche e di rete",
    },
    ja: {
      name: "電気機器",
      description: "電力・ネットワーク機器",
    },
  },
  "Specialty Tech": {
    en: {
      name: "Specialty Tech",
      description: "Specialized gadgets & devices",
    },
    "zh-CN": {
      name: "特种技术",
      description: "专业设备和小工具",
    },
    th: {
      name: "เทคโนโลยีพิเศษ",
      description: "อุปกรณ์และเครื่องมือเฉพาะทาง",
    },
    ru: {
      name: "Специальные технологии",
      description: "Специализированные устройства и гаджеты",
    },
    ko: {
      name: "특수 기술",
      description: "전문 장치 및 가젯",
    },
    it: {
      name: "Tecnologia Specializzata",
      description: "Dispositivi e gadget specializzati",
    },
    ja: {
      name: "特殊技術",
      description: "特殊デバイス・ガジェット",
    },
  },
};

// Get current language from GTranslate or default to English
export const getCurrentLanguage = (): string => {
  // Check if GTranslate is loaded and get current language
  if (typeof window !== "undefined") {
    // Language mapping for supported languages
    const langMap: Record<string, string> = {
      en: "en",
      "zh": "zh-CN",
      "zh-cn": "zh-CN",
      "zh-CN": "zh-CN",
      "zh-tw": "zh-CN",
      "zh-TW": "zh-CN",
      th: "th",
      ru: "ru",
      ko: "ko",
      it: "it",
      ja: "ja",
    };

    // Check for GTranslate language indicator (most reliable)
    const langIndicator = document.querySelector(".gt_current");
    if (langIndicator) {
      const langCode = langIndicator.getAttribute("data-gt-lang") ||
                      langIndicator.textContent?.toLowerCase().trim();
      if (langCode) {
        const mappedLang = langMap[langCode.toLowerCase()];
        if (mappedLang) return mappedLang;
      }
    }

    // Check GTranslate cookie (very reliable)
    const cookies = document.cookie.split(";");
    const gtCookie = cookies.find((cookie) => cookie.trim().startsWith("googtrans="));
    if (gtCookie) {
      const cookieValue = gtCookie.split("=")[1]?.trim();
      if (cookieValue && cookieValue !== "/") {
        // Format: /auto/en or /auto/zh-CN
        const parts = cookieValue.split("/");
        const langCode = parts[parts.length - 1];
        if (langCode && langCode !== "auto") {
          const mappedLang = langMap[langCode.toLowerCase()];
          if (mappedLang) return mappedLang;
        }
      }
    }

    // Check HTML lang attribute (GTranslate updates this)
    const htmlLang = document.documentElement.lang || 
                     document.documentElement.getAttribute("lang");
    if (htmlLang) {
      const mappedLang = langMap[htmlLang.toLowerCase()];
      if (mappedLang) return mappedLang;
    }

    // Check for GTranslate wrapper classes
    const gtWrapper = document.querySelector(".gtranslate_wrapper");
    if (gtWrapper) {
      const currentLangElement = gtWrapper.querySelector(".gt_current");
      if (currentLangElement) {
        const langAttr = currentLangElement.getAttribute("data-gt-lang");
        if (langAttr) {
          const mappedLang = langMap[langAttr.toLowerCase()];
          if (mappedLang) return mappedLang;
        }
      }
    }
  }

  return "en"; // Default to English
};

// Get translated category
export const getTranslatedCategory = (
  categoryKey: string,
  lang?: string
): { name: string; description: string } => {
  const currentLang = lang || getCurrentLanguage();
  const translations = categoryTranslations[categoryKey];

  if (!translations) {
    // Return default English if category not found
    return {
      name: categoryKey,
      description: "",
    };
  }

  // Fallback to English if current language not found
  return translations[currentLang] || translations.en;
};

