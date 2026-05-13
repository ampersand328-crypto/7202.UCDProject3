(() => {
  /** Demo-only bilingual pairing: recipients always see their UI language (ko/en). */

  function detectLang(text) {
    return /[\uAC00-\uD7A3]/.test(String(text || "")) ? "ko" : "en";
  }

  const FULL_PHRASES = [
    { ko: "직거래 가능할까요?", en: "Is in-person pickup okay?" },
    { ko: "오늘 픽업 가능하신가요?", en: "Could I pick it up today?" },
    { ko: "가격 조금 네고 가능할까요?", en: "Would you consider a small discount?" },
    { ko: "상품 상태 사진 더 보내주실 수 있나요?", en: "Could you send a few more photos of the condition?" },
    { ko: "직거래 장소는 어디가 편하세요?", en: "Where works best for you for pickup?" },
    { ko: "안녕하세요. 관심 있어 연락드립니다.", en: "Hi—I’m interested and reaching out." },
    { ko: "아직 판매 중이신가요?", en: "Is this still available?" },
    { ko: "거래 시간 언제가 편하세요?", en: "What times work for you to meet?" },
    { ko: "네, 가능합니다.", en: "Yes, that works." },
    { ko: "내일 오후는 어떠세요?", en: "How about tomorrow afternoon?" },
    { ko: "직거래로 진행하겠습니다.", en: "Let’s do pickup." },
    { ko: "감사합니다!", en: "Thank you!" },
    { ko: "좋습니다.", en: "Sounds good." },
    { ko: "가격은 고정입니다.", en: "The price is firm." },
    { ko: "문의 주셔서 감사합니다.", en: "Thanks for your message." },
  ].sort((a, b) => b.ko.length - a.ko.length);

  const KO_TO_EN_TOKENS = [
    ["안녕하세요", "Hello"],
    ["직거래", "pickup"],
    ["픽업", "pickup"],
    ["가격", "price"],
    ["네고", "negotiation"],
    ["가능", "possible"],
    ["문의", "question"],
    ["관심", "interest"],
    ["오늘", "today"],
    ["내일", "tomorrow"],
    ["사진", "photos"],
    ["상태", "condition"],
    ["거래", "deal"],
    ["주세요", "please"],
    ["있나요", "still available"],
    ["판매", "sale"],
    ["시간", "time"],
    ["어디", "where"],
    ["언제", "when"],
    ["감사합니다", "thank you"],
    ["좋습니다", "sounds good"],
    ["확인", "confirm"],
    ["연락", "message"],
  ];

  const EN_TO_KO_TOKENS = [
    ["hello", "안녕하세요"],
    ["hi there", "안녕하세요"],
    ["pickup", "직거래"],
    ["price", "가격"],
    ["thanks", "감사합니다"],
    ["thank you", "감사합니다"],
    ["still available", "아직 판매 중인지"],
    ["today", "오늘"],
    ["tomorrow", "내일"],
    ["photos", "사진"],
    ["negotiate", "네고"],
    ["possible", "가능"],
    ["confirm", "확인"],
  ];

  function koToEn(text) {
    let x = text.trim();
    for (const row of FULL_PHRASES) {
      if (x.includes(row.ko)) x = x.split(row.ko).join(row.en);
    }
    for (const [ko, en] of KO_TO_EN_TOKENS) {
      x = x.split(ko).join(en);
    }
    return x.trim() || text.trim();
  }

  function enToKo(text) {
    let x = text.trim();
    for (const row of FULL_PHRASES) {
      const esc = row.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      x = x.replace(new RegExp(esc, "gi"), row.ko);
    }
    for (const [en, ko] of EN_TO_KO_TOKENS) {
      const esc = en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      x = x.replace(new RegExp(`\\b${esc}\\b`, "gi"), ko);
    }
    return x.trim() || text.trim();
  }

  /**
   * Build stored payload so each locale column reads naturally for that language.
   * @returns {{ sourceLang: 'ko'|'en', textKo: string, textEn: string }}
   */
  function pairMessage(raw) {
    const sourceLang = detectLang(raw);
    const t = String(raw || "").trim();
    if (!t) {
      return { sourceLang: "en", textKo: "", textEn: "" };
    }
    if (sourceLang === "ko") {
      return { sourceLang, textKo: t, textEn: koToEn(t) };
    }
    return { sourceLang, textKo: enToKo(t), textEn: t };
  }

  function textForViewer(message, viewerLang) {
    const lang = viewerLang === "en" ? "en" : "ko";
    return lang === "ko" ? message.textKo : message.textEn;
  }

  window.TradeDemo = {
    ...(window.TradeDemo || {}),
    chatTranslate: {
      detectLang,
      pairMessage,
      textForViewer,
    },
  };
})();
