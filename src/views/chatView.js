(() => {
  const { featureFlags, format } = window.TradeDemo;
  const { escapeHtml, ui } = format;

  function messageBody(message, language) {
    return message.i18n?.[language]?.body ?? message.body ?? "";
  }

  function messageTime(message, language) {
    if (message.timeKey) return ui(message.timeKey, language);
    return message.i18n?.[language]?.time ?? message.time ?? "";
  }

  function renderChatView({ product, chatMessages = [], role, language }) {
    if (!featureFlags.demoChat) return "";

    if (!product) {
      return `
        <aside class="panel chat-side-panel" aria-label="${escapeHtml(ui("chatTitle", language))}">
          <div class="empty-state">${escapeHtml(ui("selectProduct", language))}</div>
        </aside>
      `;
    }

    const messages = chatMessages.length
      ? chatMessages
          .map(
            (message) => `
              <article class="chat-message ${message.role === role ? "is-current-role" : ""}">
                <div class="chat-message-meta">
                  <strong>${escapeHtml(ui(message.role, language))}</strong>
                  <span>${escapeHtml(messageTime(message, language))}</span>
                </div>
                <p>${escapeHtml(messageBody(message, language))}</p>
              </article>
            `,
          )
          .join("")
      : `<div class="chat-empty">${escapeHtml(ui("noMessages", language))}</div>`;
    const placeholder =
      role === "seller" ? ui("chatPlaceholderSeller", language) : ui("chatPlaceholderBuyer", language);

    return `
      <aside class="panel chat-side-panel" aria-label="${escapeHtml(ui("chatTitle", language))}">
        <section class="chat-panel">
          <div>
            <h3>${escapeHtml(ui("chatTitle", language))}</h3>
            <p>${escapeHtml(ui("chatSubtitle", language))}</p>
          </div>
          <div class="chat-thread">
            ${messages}
          </div>
          <form class="chat-form" data-action="send-chat-message" data-id="${product.id}">
            <label class="field">
              <span>${escapeHtml(ui("chatInputLabel", language))}</span>
              <textarea name="message" required maxlength="220" placeholder="${escapeHtml(placeholder)}"></textarea>
            </label>
            <div class="form-actions">
              <button class="primary-button" type="submit">${escapeHtml(ui("sendMessage", language))}</button>
            </div>
          </form>
        </section>
      </aside>
    `;
  }

  window.TradeDemo = {
    ...window.TradeDemo,
    renderChatView,
  };
})();
