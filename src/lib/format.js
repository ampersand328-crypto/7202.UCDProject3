(() => {
  const { appCopy, imageOptions, optionLabels, uiText } = window.TradeDemo;
  const imageMap = new Map(imageOptions.map((image) => [image.key, image]));

  function getLanguage(language) {
    return language === "en" ? "en" : "ko";
  }

  function formatPrice(price, language = "ko") {
    const amount = Number(price || 0);
    const usdAmount = Math.round(amount / 1350);
    const usdText = `$${usdAmount.toLocaleString("en-US")}`;
    if (getLanguage(language) === "en") {
      return `₩${amount.toLocaleString("en-US")} · approx. ${usdText}`;
    }

    return `${amount.toLocaleString("ko-KR")}원 · 약 ${usdText}`;
  }

  function getImage(imageKey) {
    return imageMap.get(imageKey) || imageOptions[0];
  }

  function statusClass(status) {
    if (status === "예약중") return "status-reserved";
    if (status === "거래완료") return "status-done";
    return "status-sale";
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function ui(key, language = "ko", ...args) {
    const dictionary = uiText[getLanguage(language)] || uiText.ko;
    const value = dictionary[key] ?? uiText.ko[key] ?? key;
    return typeof value === "function" ? value(...args) : value;
  }

  function appText(key, language = "ko") {
    const copy = appCopy[getLanguage(language)] || appCopy.ko;
    return copy[key] ?? appCopy.ko[key] ?? "";
  }

  function optionLabel(group, key, language = "ko") {
    const entry = optionLabels[group]?.[key];
    if (!entry) return key;
    return entry[getLanguage(language)] ?? entry.ko ?? key;
  }

  function productText(product, field, language = "ko") {
    if (!product) return "";
    const localized = product.i18n?.[getLanguage(language)]?.[field];
    return localized ?? product[field] ?? "";
  }

  window.TradeDemo = {
    ...window.TradeDemo,
    format: {
      formatPrice,
      getImage,
      statusClass,
      escapeHtml,
      ui,
      appText,
      optionLabel,
      productText,
    },
  };
})();
