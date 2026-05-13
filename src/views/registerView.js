(() => {
  const { categories, conditions, defaultNewProduct, imageOptions, format, featureFlags } = window.TradeDemo;
  const { escapeHtml, optionLabel, ui } = format;

  function options(values, selected, group, language) {
    return values
      .map(
        (value) =>
          `<option value="${value}" ${selected === value ? "selected" : ""}>${escapeHtml(optionLabel(group, value, language))}</option>`,
      )
      .join("");
  }

  function renderRegisterView({ language = "ko" } = {}) {
    const imagePicker = imageOptions
      .map(
        (image, index) => `
          <label class="asset-option">
            <input type="radio" name="imageKey" value="${image.key}" ${index === 0 ? "checked" : ""} />
            <img src="${image.src}" alt="" />
            <span>${escapeHtml(optionLabel("images", image.key, language))}</span>
          </label>
        `,
      )
      .join("");

    return `
      <section class="panel form-shell${featureFlags.registration ? " prototype-addon" : ""}" aria-label="${escapeHtml(ui("register", language))}">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">${escapeHtml(ui("register", language))}</h2>
            <p class="panel-meta">${escapeHtml(ui("requiredOnly", language))}</p>
          </div>
        </div>
        <form class="form-grid" data-action="create-product">
          <label class="field">
            <span>${escapeHtml(ui("title", language))}</span>
            <input name="title" required maxlength="40" placeholder="${escapeHtml(ui("titlePlaceholder", language))}" />
          </label>
          <label class="field">
            <span>${escapeHtml(ui("price", language))}</span>
            <input name="price" required type="number" min="0" step="1000" placeholder="${escapeHtml(ui("pricePlaceholder", language))}" />
          </label>
          <label class="field">
            <span>${escapeHtml(ui("category", language))}</span>
            <select name="category">${options(categories, defaultNewProduct.category, "categories", language)}</select>
          </label>
          <label class="field">
            <span>${escapeHtml(ui("condition", language))}</span>
            <select name="condition">${options(conditions, defaultNewProduct.condition, "conditions", language)}</select>
          </label>
          <label class="field field-full">
            <span>${escapeHtml(ui("neighborhood", language))}</span>
            <input name="neighborhood" required value="${escapeHtml(ui("defaultNeighborhood", language))}" />
          </label>
          <label class="field field-full">
            <span>${escapeHtml(ui("description", language))}</span>
            <textarea name="description" required maxlength="220" placeholder="${escapeHtml(ui("descriptionPlaceholder", language))}"></textarea>
          </label>
          <div class="field field-full">
            <span>${escapeHtml(ui("photo", language))}</span>
            <div class="asset-picker">${imagePicker}</div>
          </div>
          <div class="form-actions field-full">
            <button class="primary-button" type="submit">${escapeHtml(ui("submitRegister", language))}</button>
            <button class="ghost-button" type="button" data-action="go-list">${escapeHtml(ui("backToList", language))}</button>
          </div>
        </form>
      </section>
    `;
  }

  window.TradeDemo = {
    ...window.TradeDemo,
    renderRegisterView,
  };
})();
