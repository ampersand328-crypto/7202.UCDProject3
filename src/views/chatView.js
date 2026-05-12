(() => {
  const { featureFlags, format } = window.TradeDemo;
  const { escapeHtml, productText, ui } = format;

  function messageBody(message, language) {
    return message.i18n?.[language]?.body ?? message.body ?? "";
  }

  function messageTime(message, language) {
    if (message.timeKey) return ui(message.timeKey, language);
    return message.i18n?.[language]?.time ?? message.time ?? "";
  }

  function participantName(product, role, language) {
    if (role === "seller") return productText(product, "seller", language);
    return ui("buyerDemoName", language);
  }

  function renderChatView({ product, chatMessages = [], role, language, translationDraft = null }) {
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
          .map((message) => {
            const name = participantName(product, message.role, language);
            const participant = featureFlags.profileHistory
              ? `<button class="profile-link chat-profile-link" type="button" data-action="open-profile" data-profile-role="${message.role}" data-profile-name="${escapeHtml(name)}">
                  ${escapeHtml(name)}
                </button>`
              : escapeHtml(name);

            return `
              <article class="chat-message ${message.role === role ? "is-current-role" : ""}">
                <div class="chat-message-meta">
                  <strong>${participant}</strong>
                  <span>${escapeHtml(messageTime(message, language))}</span>
                </div>
                <p>${escapeHtml(messageBody(message, language))}</p>
                ${
                  message.originalBody
                    ? `<div class="chat-original">
                        <strong>${escapeHtml(ui("originalMessage", language))}</strong>
                        <span>${escapeHtml(message.originalBody)}</span>
                      </div>`
                    : ""
                }
              </article>
            `;
          })
          .join("")
      : `<div class="chat-empty">${escapeHtml(ui("noMessages", language))}</div>`;
    const placeholder =
      role === "seller" ? ui("chatPlaceholderSeller", language) : ui("chatPlaceholderBuyer", language);
    const draftValue = translationDraft?.productId === product.id ? translationDraft.body : "";
    const translationPanel =
      featureFlags.messageTranslation && translationDraft?.productId === product.id
        ? `
          <div class="translation-preview feature-highlight">
            <div class="translation-preview-header">
              <strong>${escapeHtml(ui("translationPreview", language))}</strong>
              <span>${escapeHtml(translationDraft.targetLabel)}</span>
            </div>
            <p>${escapeHtml(translationDraft.translatedBody)}</p>
            <label class="inline-check">
              <input type="checkbox" name="useTranslation" checked />
              <span>${escapeHtml(ui("useTranslatedMessage", language))}</span>
            </label>
            <small>${escapeHtml(ui("translationHint", language))}</small>
          </div>
        `
        : "";
    const translationButton = featureFlags.messageTranslation
      ? `<button class="ghost-button feature-highlight" type="button" data-action="translate-chat-message">${escapeHtml(ui("translateMessage", language))}</button>`
      : "";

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
              <textarea name="message" required maxlength="220" placeholder="${escapeHtml(placeholder)}">${escapeHtml(draftValue)}</textarea>
            </label>
            ${translationPanel}
            <div class="form-actions">
              ${translationButton}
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
