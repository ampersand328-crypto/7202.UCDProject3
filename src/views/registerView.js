(() => {
  const { categories, conditions, defaultNewProduct, imageOptions, sellerTypes, format } = window.TradeDemo;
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
      <section class="panel form-shell" aria-label="${escapeHtml(ui("register", language))}">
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
          <label class="field feature-highlight">
            <span>${escapeHtml(ui("sellerType", language))}</span>
            <select name="sellerType">${options(sellerTypes, "foreign", "sellerTypes", language)}</select>
          </label>
          <label class="field field-full">
            <span>${escapeHtml(ui("neighborhood", language))}</span>
            <input name="neighborhood" required value="${escapeHtml(ui("defaultNeighborhood", language))}" />
          </label>
          <label class="field field-full">
            <span>${escapeHtml(ui("description", language))}</span>
            <textarea name="description" required maxlength="220" placeholder="${escapeHtml(ui("descriptionPlaceholder", language))}"></textarea>
          </label>
          <section class="form-section feature-highlight field-full" aria-label="${escapeHtml(ui("productFacts", language))}">
            <div>
              <h3>${escapeHtml(ui("productFacts", language))}</h3>
              <p>${escapeHtml(ui("productFactsInputHint", language))}</p>
            </div>
            <label class="field">
              <span>${escapeHtml(ui("originCountry", language))}</span>
              <input name="originCountry" maxlength="42" placeholder="${escapeHtml(ui("originCountryPlaceholder", language))}" />
            </label>
            <label class="field">
              <span>${escapeHtml(ui("originalPrice", language))}</span>
              <input name="originalPrice" type="number" min="0" step="1000" placeholder="${escapeHtml(ui("pricePlaceholder", language))}" />
            </label>
            <label class="field">
              <span>${escapeHtml(ui("brandModel", language))}</span>
              <input name="brandModel" maxlength="48" placeholder="${escapeHtml(ui("brandModelPlaceholder", language))}" />
            </label>
            <label class="field">
              <span>${escapeHtml(ui("purchasePeriod", language))}</span>
              <input name="purchasePeriod" maxlength="32" placeholder="${escapeHtml(ui("purchasePeriodPlaceholder", language))}" />
            </label>
            <label class="field field-full">
              <span>${escapeHtml(ui("productInfoSource", language))}</span>
              <input name="productInfoSource" maxlength="64" placeholder="${escapeHtml(ui("productInfoSourcePlaceholder", language))}" />
            </label>
          </section>
          <section class="form-section feature-highlight field-full" aria-label="${escapeHtml(ui("saleTiming", language))}">
            <div>
              <h3>${escapeHtml(ui("saleTiming", language))}</h3>
              <p>${escapeHtml(ui("reserveEarlyHint", language))}</p>
            </div>
            <label class="field">
              <span>${escapeHtml(ui("availableFrom", language))}</span>
              <input name="availableFrom" type="date" />
            </label>
            <label class="field">
              <span>${escapeHtml(ui("sellBy", language))}</span>
              <input name="sellBy" type="date" />
            </label>
            <label class="inline-check field-full">
              <input name="reserveEarly" type="checkbox" checked />
              <span>${escapeHtml(ui("reserveEarly", language))}</span>
            </label>
          </section>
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
