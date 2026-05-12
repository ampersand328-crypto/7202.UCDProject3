(() => {
  const { featureFlags, format } = window.TradeDemo;
  const { escapeHtml, formatPrice, getImage, optionLabel, productText, statusClass, ui } = format;

  function productCard(
    product,
    { isFavorite = false, isSelected = false, role = "buyer", language = "ko" } = {},
  ) {
    const image = getImage(product.imageKey);
    const favoriteButton = featureFlags.favorites && role === "buyer"
      ? `<button class="favorite-toggle" type="button" data-action="toggle-favorite" data-id="${product.id}" aria-label="${escapeHtml(ui("favoriteItem", language))}">
          ${isFavorite ? "♥" : "♡"}
        </button>`
      : "";
    const sellerTypeBadge = featureFlags.sellerTypeFilter && product.sellerType
      ? `<span class="badge feature-highlight-inline">${escapeHtml(optionLabel("sellerTypes", product.sellerType, language))}</span>`
      : "";
    const timingBadge = featureFlags.stayPlanning && product.salePlan?.reserveEarly
      ? `<span class="badge status-reserved feature-highlight-inline">${escapeHtml(ui("reserveEarly", language))}</span>`
      : "";

    return `
      <article class="product-card ${isSelected ? "is-selected" : ""}">
        <button class="card-select" type="button" data-action="select-product" data-id="${product.id}">
          <div class="product-photo">
            <img src="${image.src}" alt="${escapeHtml(productText(product, "title", language))}" />
          </div>
          <div class="card-body">
            <h3 class="card-title">${escapeHtml(productText(product, "title", language))}</h3>
            <div class="price">${formatPrice(product.price, language)}</div>
            <div class="badge-row">
              <span class="badge ${statusClass(product.status)}">${escapeHtml(optionLabel("statuses", product.status, language))}</span>
              <span class="badge">${escapeHtml(optionLabel("conditions", product.condition, language))}</span>
              ${sellerTypeBadge}
              ${timingBadge}
            </div>
            <div class="card-meta">${escapeHtml(productText(product, "neighborhood", language))} · ${escapeHtml(productText(product, "postedAt", language))}</div>
          </div>
        </button>
        ${favoriteButton}
      </article>
    `;
  }

  window.TradeDemo = {
    ...window.TradeDemo,
    productCard,
  };
})();
