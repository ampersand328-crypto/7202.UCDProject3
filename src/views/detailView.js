(() => {
  const { featureFlags, format, statuses, statusCopy } = window.TradeDemo;
  const {
    escapeHtml,
    formatPrice,
    getImage,
    optionLabel,
    productText,
    statusClass,
    ui,
  } = format;

  function renderStatusSteps(product, language) {
    const activeIndex = Math.max(0, statuses.indexOf(product.status));

    return `
      <div class="status-steps" aria-label="${escapeHtml(ui("transactionStatus", language))}">
        ${statuses
          .map(
            (status, index) => `
              <div class="status-step ${index <= activeIndex ? "is-active" : ""}">
                <span>${index + 1}</span>
                <strong>${escapeHtml(optionLabel("statuses", status, language))}</strong>
              </div>
            `,
          )
          .join("")}
      </div>
    `;
  }

  function renderSellerStatusControls(product, language) {
    if (!featureFlags.reservationStatus && !featureFlags.completionStatus) return "";

    return `
      <div class="detail-actions">
        ${statuses
          .map(
            (status) => `
              <button class="tool-button ${product.status === status ? "is-active" : ""}" type="button" data-action="set-product-status" data-id="${product.id}" data-status="${status}">
                ${escapeHtml(optionLabel("statuses", status, language))}
              </button>
            `,
          )
          .join("")}
      </div>
    `;
  }

  function renderSellerDescriptionForm(product, language) {
    return `
      <form class="description-form" data-action="update-description" data-id="${product.id}">
        <label class="field">
          <span>${escapeHtml(ui("productDescription", language))}</span>
          <textarea name="description" required maxlength="320">${escapeHtml(productText(product, "description", language))}</textarea>
        </label>
        <div class="form-actions">
          <button class="primary-button" type="submit">${escapeHtml(ui("saveDescription", language))}</button>
        </div>
      </form>
    `;
  }

  function messageBody(message, language) {
    return message.i18n?.[language]?.body ?? message.body ?? "";
  }

  function messageTime(message, language) {
    if (message.timeKey) return ui(message.timeKey, language);
    return message.i18n?.[language]?.time ?? message.time ?? "";
  }

  function renderChatPanel(product, chatMessages, role, language) {
    if (!featureFlags.demoChat) return "";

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
      <section class="chat-panel" aria-label="${escapeHtml(ui("chatTitle", language))}">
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
    `;
  }

  function renderDetailView({ product, isFavorite, eventMessage, role, language, chatMessages = [] }) {
    if (!product) {
      return `
        <aside class="panel detail-panel" aria-label="${escapeHtml(ui("productDetail", language))}">
          <div class="empty-state">${escapeHtml(ui("selectProduct", language))}</div>
        </aside>
      `;
    }

    const image = getImage(product.imageKey);
    const favoriteButton = featureFlags.favorites && role === "buyer"
      ? `<button class="ghost-button" type="button" data-action="toggle-favorite" data-id="${product.id}">
          ${escapeHtml(ui(isFavorite ? "unfavorite" : "favorite", language))}
        </button>`
      : "";

    const inquiryButton = featureFlags.inquiryIntent && role === "buyer"
      ? `<button class="primary-button" type="button" data-action="inquiry" data-id="${product.id}">${escapeHtml(ui("inquiry", language))}</button>`
      : "";

    const eventBox = eventMessage
      ? `
        <div class="event-box" role="status">
          <strong>${escapeHtml(ui("recentAction", language))}</strong>
          <div class="event-line">${escapeHtml(eventMessage)}</div>
        </div>
      `
      : "";
    const roleStatusCopy = statusCopy[language]?.[product.status]?.[role] ?? "";
    const buyerActions =
      role === "buyer" && (inquiryButton || favoriteButton)
        ? `<div class="detail-actions">${inquiryButton}${favoriteButton}</div>`
        : "";
    const sellerActions = role === "seller" ? renderSellerStatusControls(product, language) : "";
    const sellerDescription =
      role === "seller" ? renderSellerDescriptionForm(product, language) : "";
    const buyerDescription =
      role === "buyer"
        ? `<section class="detail-section">
            <h3>${escapeHtml(ui("productDescription", language))}</h3>
            <p class="detail-description">${escapeHtml(productText(product, "description", language))}</p>
          </section>`
        : "";
    const chatPanel = renderChatPanel(product, chatMessages, role, language);

    return `
      <aside class="panel detail-panel" aria-label="${escapeHtml(ui("productStatus", language))}">
        <div class="detail-image">
          <img src="${image.src}" alt="${escapeHtml(productText(product, "title", language))}" />
        </div>
        <div class="detail-body">
          <div class="detail-title-row">
            <div>
              <h2 class="detail-title">${escapeHtml(productText(product, "title", language))}</h2>
              <div class="detail-meta">${escapeHtml(productText(product, "neighborhood", language))} · ${escapeHtml(ui("sellerPrefix", language))} ${escapeHtml(productText(product, "seller", language))}</div>
            </div>
            <span class="badge ${statusClass(product.status)}">${escapeHtml(optionLabel("statuses", product.status, language))}</span>
          </div>
          <div class="price">${formatPrice(product.price, language)}</div>
          <section class="status-panel">
            <div>
              <h3>${escapeHtml(ui("transactionStatus", language))}</h3>
              <p>${escapeHtml(roleStatusCopy)}</p>
            </div>
            ${renderStatusSteps(product, language)}
            ${sellerActions}
          </section>
          <div class="detail-specs">
            <div class="spec">
              <span>${escapeHtml(ui("category", language))}</span>
              <strong>${escapeHtml(optionLabel("categories", product.category, language))}</strong>
            </div>
            <div class="spec">
              <span>${escapeHtml(ui("condition", language))}</span>
              <strong>${escapeHtml(optionLabel("conditions", product.condition, language))}</strong>
            </div>
            <div class="spec">
              <span>${escapeHtml(ui("neighborhood", language))}</span>
              <strong>${escapeHtml(productText(product, "neighborhood", language))}</strong>
            </div>
            <div class="spec">
              <span>${escapeHtml(ui("postedAt", language))}</span>
              <strong>${escapeHtml(productText(product, "postedAt", language))}</strong>
            </div>
          </div>
          ${buyerDescription}
          ${sellerDescription}
          ${buyerActions}
          ${chatPanel}
          ${eventBox}
        </div>
      </aside>
    `;
  }

  window.TradeDemo = {
    ...window.TradeDemo,
    renderDetailView,
  };
})();
