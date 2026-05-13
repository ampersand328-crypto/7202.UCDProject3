(() => {
  const { categories, featureFlags, statuses, productCard, format } = window.TradeDemo;
  const { escapeHtml, optionLabel, ui } = format;

  function renderListView({ products, filters, favorites, selectedId, role, language }) {
    const categoryFilter = featureFlags.categoryFilter
      ? `
        <div class="chip-row prototype-addon catalog-category-addon" role="list" aria-label="${escapeHtml(ui("category", language))}">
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
        <div class="prototype-addon prototype-addon--inline catalog-search-addon">
          <label class="field">
            <span>${escapeHtml(ui("search", language))}</span>
            <input type="search" data-action="search" value="${escapeHtml(filters.query)}" placeholder="${escapeHtml(ui("searchPlaceholder", language))}" />
          </label>
        </div>
      `
      : "";

    const statusOptions = statuses
      .map(
        (status) =>
          `<option value="${status}" ${filters.status === status ? "selected" : ""}>${escapeHtml(optionLabel("statuses", status, language))}</option>`,
      )
      .join("");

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
        <div class="filters">
          ${searchInput}
          <label class="field">
            <span>${escapeHtml(ui("status", language))}</span>
            <select data-action="set-status">
              <option value="all" ${filters.status === "all" ? "selected" : ""}>${escapeHtml(ui("all", language))}</option>
              ${statusOptions}
            </select>
          </label>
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
