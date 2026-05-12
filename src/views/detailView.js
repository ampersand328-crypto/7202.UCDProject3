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

  function productInfoValue(product, field, language) {
    return product.i18n?.[language]?.productInfo?.[field] ?? product.productInfo?.[field] ?? "";
  }

  function renderProductFacts(product, language) {
    if (!featureFlags.productFacts) return "";

    const originalPrice = product.productInfo?.originalPrice
      ? formatPrice(product.productInfo.originalPrice, language)
      : ui("unavailable", language);
    const facts = [
      [ui("originCountry", language), productInfoValue(product, "originCountry", language)],
      [ui("originalPrice", language), originalPrice],
      [ui("brandModel", language), productInfoValue(product, "brandModel", language)],
      [ui("purchasePeriod", language), productInfoValue(product, "purchasePeriod", language)],
    ];
    const source = productInfoValue(product, "source", language) || ui("unavailable", language);
    return `
      <section class="product-facts feature-highlight">
        <div>
          <h3>${escapeHtml(ui("productFacts", language))}</h3>
          <p>${escapeHtml(ui("productFactsDemoNotice", language))}</p>
        </div>
        <div class="product-fact-grid">
          ${facts
            .map(
              ([label, value]) => `
                <div class="spec">
                  <span>${escapeHtml(label)}</span>
                  <strong>${escapeHtml(value || ui("unavailable", language))}</strong>
                </div>
              `,
            )
            .join("")}
        </div>
        <div class="product-info-source">
          <span>${escapeHtml(ui("productInfoSource", language))}</span>
          <strong>${escapeHtml(source)}</strong>
        </div>
      </section>
    `;
  }

  function renderStayPlan(product, role, language) {
    if (!featureFlags.stayPlanning) return "";

    const salePlan = product.salePlan || {};
    const availableFrom = salePlan.availableFrom || ui("unavailable", language);
    const sellBy = salePlan.sellBy || ui("unavailable", language);
    const reserveCopy = salePlan.reserveEarly ? ui("reserveEarly", language) : ui("inquiry", language);
    const buyerAction = role === "buyer" && salePlan.reserveEarly
      ? `<button class="primary-button" type="button" data-action="pre-reserve" data-id="${product.id}">${escapeHtml(ui("preReserve", language))}</button>`
      : "";

    return `
      <section class="stay-plan-card feature-highlight">
        <div>
          <h3>${escapeHtml(ui("saleTiming", language))}</h3>
          <p>${escapeHtml(ui("stayPlanDemoNotice", language))}</p>
        </div>
        <div class="stay-timeline">
          <div>
            <span>${escapeHtml(ui("availableFrom", language))}</span>
            <strong>${escapeHtml(availableFrom)}</strong>
          </div>
          <div>
            <span>${escapeHtml(ui("sellBy", language))}</span>
            <strong>${escapeHtml(sellBy)}</strong>
          </div>
          <div>
            <span>${escapeHtml(ui("reserveEarly", language))}</span>
            <strong>${escapeHtml(reserveCopy)}</strong>
          </div>
        </div>
        ${buyerAction ? `<div class="detail-actions">${buyerAction}</div>` : ""}
      </section>
    `;
  }

  function renderDetailView({ product, isFavorite, eventMessage, role, language }) {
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
    const sellerName = productText(product, "seller", language);
    const sellerProfile = featureFlags.profileHistory
      ? `<button class="profile-link" type="button" data-action="open-profile" data-profile-role="seller" data-profile-name="${escapeHtml(sellerName)}">
          ${escapeHtml(sellerName)}
        </button>`
      : escapeHtml(sellerName);
    const sellerType = product.sellerType
      ? optionLabel("sellerTypes", product.sellerType, language)
      : ui("unavailable", language);

    return `
      <aside class="panel detail-panel" aria-label="${escapeHtml(ui("productStatus", language))}">
        <div class="detail-image">
          <img src="${image.src}" alt="${escapeHtml(productText(product, "title", language))}" />
        </div>
        <div class="detail-body">
          <div class="detail-title-row">
            <div>
              <h2 class="detail-title">${escapeHtml(productText(product, "title", language))}</h2>
              <div class="detail-meta">${escapeHtml(productText(product, "neighborhood", language))} · ${escapeHtml(ui("sellerPrefix", language))} ${sellerProfile}</div>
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
          ${renderStayPlan(product, role, language)}
          ${renderProductFacts(product, language)}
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
            <div class="spec feature-highlight">
              <span>${escapeHtml(ui("sellerType", language))}</span>
              <strong>${escapeHtml(sellerType)}</strong>
            </div>
          </div>
          ${buyerDescription}
          ${sellerDescription}
          ${buyerActions}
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
