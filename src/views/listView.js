(() => {
  const { categories, featureFlags, sellerTypes, statuses, productCard, format } = window.TradeDemo;
  const { escapeHtml, optionLabel, ui } = format;

  function requestText(request, field, language) {
    return request.i18n?.[language]?.[field] ?? request[field] ?? "";
  }

  function renderWantedRequests({ wantedRequests = [], role, language }) {
    if (!featureFlags.stayPlanning || role !== "buyer") return "";

    const requests = wantedRequests.length
      ? wantedRequests
          .map(
            (request) => `
              <article class="wanted-request">
                <div>
                  <strong>${escapeHtml(requestText(request, "item", language))}</strong>
                  <span>${escapeHtml(ui("neededBy", language))} ${escapeHtml(request.neededBy || ui("unavailable", language))}</span>
                </div>
                <p>${escapeHtml(requestText(request, "note", language))}</p>
                <small>${escapeHtml(ui("stayUntil", language))}: ${escapeHtml(request.stayUntil || ui("unavailable", language))}</small>
              </article>
            `,
          )
          .join("")
      : `<div class="empty-state compact">${escapeHtml(ui("noWantedRequests", language))}</div>`;

    return `
      <section class="stay-planning-box feature-highlight" aria-label="${escapeHtml(ui("wantedRequests", language))}">
        <div class="stay-planning-header">
          <div>
            <h3>${escapeHtml(ui("wantedRequests", language))}</h3>
            <p>${escapeHtml(ui("wantedRequestSubtitle", language))}</p>
          </div>
        </div>
        <form class="wanted-form" data-action="create-wanted-request">
          <label class="field">
            <span>${escapeHtml(ui("wantedItem", language))}</span>
            <input name="item" required maxlength="46" placeholder="${escapeHtml(ui("wantedItemPlaceholder", language))}" />
          </label>
          <label class="field">
            <span>${escapeHtml(ui("neededBy", language))}</span>
            <input name="neededBy" type="date" required />
          </label>
          <label class="field">
            <span>${escapeHtml(ui("stayUntil", language))}</span>
            <input name="stayUntil" type="date" />
          </label>
          <label class="field field-full">
            <span>${escapeHtml(ui("wantedNote", language))}</span>
            <input name="note" maxlength="90" placeholder="${escapeHtml(ui("wantedNotePlaceholder", language))}" />
          </label>
          <div class="form-actions field-full">
            <button class="primary-button" type="submit">${escapeHtml(ui("postWantedRequest", language))}</button>
          </div>
        </form>
        <div class="wanted-list">${requests}</div>
      </section>
    `;
  }

  function renderListView({ products, filters, favorites, selectedId, role, language, wantedRequests = [] }) {
    const categoryFilter = featureFlags.categoryFilter
      ? `
        <div class="chip-row" role="list" aria-label="${escapeHtml(ui("category", language))}">
          ${["all", ...categories]
            .map((category) => {
              const label =
                category === "all" ? ui("all", language) : optionLabel("categories", category, language);
              return `<button class="chip ${filters.category === category ? "is-active" : ""}" type="button" data-action="set-category" data-category="${category}">${escapeHtml(label)}</button>`;
            })
            .join("")}
        </div>
      `
      : "";

    const searchInput = featureFlags.search
      ? `
        <label class="field feature-highlight">
          <span>${escapeHtml(ui("search", language))}</span>
          <input type="search" data-action="search" value="${escapeHtml(filters.query)}" placeholder="${escapeHtml(ui("searchPlaceholder", language))}" />
        </label>
      `
      : "";

    const statusOptions = statuses
      .map(
        (status) =>
          `<option value="${status}" ${filters.status === status ? "selected" : ""}>${escapeHtml(optionLabel("statuses", status, language))}</option>`,
      )
      .join("");
    const sellerTypeFilter = featureFlags.sellerTypeFilter
      ? `
        <label class="field">
          <span>${escapeHtml(ui("sellerType", language))}</span>
          <select data-action="set-seller-type">
            <option value="all" ${filters.sellerType === "all" ? "selected" : ""}>${escapeHtml(ui("all", language))}</option>
            ${sellerTypes
              .map(
                (sellerType) =>
                  `<option value="${sellerType}" ${filters.sellerType === sellerType ? "selected" : ""}>${escapeHtml(optionLabel("sellerTypes", sellerType, language))}</option>`,
              )
              .join("")}
          </select>
        </label>
      `
      : "";

    const productGrid = products.length
      ? products
          .map((product) =>
            productCard(product, {
              isFavorite: favorites.has(product.id),
              isSelected: selectedId === product.id,
              role,
              language,
            }),
          )
          .join("")
      : `<div class="empty-state">${escapeHtml(ui("noProducts", language))}</div>`;

    return `
      <section class="panel catalog-panel" aria-label="${escapeHtml(ui("productList", language))}">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">${escapeHtml(ui("productList", language))}</h2>
            <p class="panel-meta">${escapeHtml(ui("itemCount", language, products.length))}</p>
          </div>
        </div>
        ${renderWantedRequests({ wantedRequests, role, language })}
        <div class="filters">
          ${searchInput}
          <label class="field">
            <span>${escapeHtml(ui("status", language))}</span>
            <select data-action="set-status">
              <option value="all" ${filters.status === "all" ? "selected" : ""}>${escapeHtml(ui("all", language))}</option>
              ${statusOptions}
            </select>
          </label>
          ${sellerTypeFilter}
        </div>
        ${categoryFilter}
        <div class="product-grid">
          ${productGrid}
        </div>
      </section>
    `;
  }

  window.TradeDemo = {
    ...window.TradeDemo,
    renderListView,
  };
})();
