(() => {
  const STORAGE_KEY = "tradeDemo.chat.v1";

  function readAll() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeAll(data) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function getThread(productId) {
    const data = readAll();
    const thread = data[productId];
    return Array.isArray(thread) ? thread : [];
  }

  /** @param {{ id: string, senderRole: string, sourceLang: string, textKo: string, textEn: string, createdAt: string }} message */
  function appendMessage(productId, message) {
    const data = readAll();
    const next = Array.isArray(data[productId]) ? [...data[productId]] : [];
    next.push(message);
    data[productId] = next;
    writeAll(data);
  }

  window.TradeDemo = {
    ...(window.TradeDemo || {}),
    chatStore: {
      getThread,
      appendMessage,
    },
  };
})();
