(() => {
  const {
    featureFlags,
    sampleChatMessages,
    sampleProducts,
    renderChatView,
    renderDetailView,
    renderListView,
    renderRegisterView,
    format,
    languages,
    roles,
  } = window.TradeDemo;
  const { appText, escapeHtml, optionLabel, productText, ui } = format;

  const state = {
    language: "ko",
    role: "buyer",
    view: "catalog",
    products: sampleProducts.map((product) => ({ ...product })),
    chatMessages: Object.fromEntries(
      Object.entries(sampleChatMessages || {}).map(([productId, messages]) => [
        productId,
        messages.map((message) => ({
          ...message,
          i18n: message.i18n ? { ...message.i18n } : undefined,
        })),
      ]),
    ),
    selectedId: sampleProducts[0]?.id ?? null,
    favorites: new Set(),
    filters: {
      query: "",
      category: "all",
      status: "all",
    },
    eventMessage: "",
  };

  const app = document.querySelector("#app");

  function getSelectedProduct() {
    return state.products.find((product) => product.id === state.selectedId) ?? null;
  }

  function getChatMessages(productId) {
    return state.chatMessages[productId] || [];
  }

  function getFilteredProducts() {
    const query = state.filters.query.trim().toLowerCase();

    return state.products.filter((product) => {
      const searchableText = [
        productText(product, "title", state.language),
        productText(product, "description", state.language),
        productText(product, "neighborhood", state.language),
        productText(product, "seller", state.language),
        optionLabel("categories", product.category, state.language),
        optionLabel("conditions", product.condition, state.language),
        optionLabel("statuses", product.status, state.language),
        product.title,
        product.description,
        product.neighborhood,
        product.seller,
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery =
        !query || searchableText.includes(query);
      const matchesCategory =
        state.filters.category === "all" || product.category === state.filters.category;
      const matchesStatus =
        state.filters.status === "all" || product.status === state.filters.status;

      return matchesQuery && matchesCategory && matchesStatus;
    });
  }

  function renderShell(content) {
    document.title = appText("name", state.language);

    const languageSwitch = `
      <div class="segmented language-switch" role="group" aria-label="${escapeHtml(ui("languageSelect", state.language))}">
        ${languages
          .map(
            (language) => `
              <button class="nav-button ${state.language === language.key ? "is-active" : ""}" type="button" data-action="set-language" data-language="${language.key}">
                ${escapeHtml(language.label)}
              </button>
            `,
          )
          .join("")}
      </div>
    `;
    const roleSwitch = `
      <div class="segmented role-switch" role="group" aria-label="${escapeHtml(ui("roleSelect", state.language))}">
        ${roles
          .map(
            (role) => `
              <button class="nav-button ${state.role === role.key ? "is-active" : ""}" type="button" data-action="set-role" data-role="${role.key}">
                ${escapeHtml(ui(role.key, state.language))}
              </button>
            `,
          )
          .join("")}
      </div>
    `;
    const nav = `
      <div class="segmented" role="navigation" aria-label="${escapeHtml(ui("mainNavigation", state.language))}">
        <button class="nav-button ${state.view === "catalog" ? "is-active" : ""}" type="button" data-action="go-list">${escapeHtml(ui("catalog", state.language))}</button>
        ${
          featureFlags.registration && state.role === "seller"
            ? `<button class="nav-button ${state.view === "register" ? "is-active" : ""}" type="button" data-action="go-register">${escapeHtml(ui("register", state.language))}</button>`
            : ""
        }
      </div>
    `;

    app.innerHTML = `
      <div class="app-shell">
        <header class="topbar">
          <div class="brand">
            <div class="brand-mark" aria-hidden="true">${state.language === "en" ? "M" : "동"}</div>
            <div>
              <h1 class="brand-title">${escapeHtml(appText("name", state.language))}</h1>
              <p class="brand-subtitle">${escapeHtml(appText("subtitle", state.language))}</p>
            </div>
          </div>
          <div class="top-actions">${languageSwitch}${roleSwitch}${nav}</div>
        </header>
        <main class="page">${content}</main>
      </div>
      ${
        state.eventMessage
          ? `<div class="toast" role="status">${escapeHtml(state.eventMessage)}</div>`
          : ""
      }
    `;
  }

  function renderCatalog({ focusSearch = false } = {}) {
    const filteredProducts = getFilteredProducts();
    const visibleSelected = filteredProducts.some((product) => product.id === state.selectedId);

    if (!visibleSelected) {
      state.selectedId = filteredProducts[0]?.id ?? null;
    }

    renderShell(`
      <div class="catalog-shell">
        ${renderListView({
          products: filteredProducts,
          filters: state.filters,
          favorites: state.favorites,
          selectedId: state.selectedId,
          role: state.role,
          language: state.language,
        })}
        ${renderDetailView({
          product: getSelectedProduct(),
          isFavorite: state.favorites.has(state.selectedId),
          eventMessage: state.eventMessage,
          role: state.role,
          language: state.language,
        })}
        ${renderChatView({
          product: getSelectedProduct(),
          chatMessages: getChatMessages(state.selectedId),
          role: state.role,
          language: state.language,
        })}
      </div>
    `);

    if (focusSearch) {
      const searchInput = app.querySelector("[data-action='search']");
      if (searchInput) {
        searchInput.focus();
        searchInput.setSelectionRange(state.filters.query.length, state.filters.query.length);
      }
    }
  }

  function render() {
    if (state.role !== "seller" && state.view === "register") {
      state.view = "catalog";
    }

    if (state.view === "register") {
      renderShell(renderRegisterView({ language: state.language }));
      return;
    }

    renderCatalog();
  }

  function showEvent(message) {
    state.eventMessage = message;
    render();
    window.clearTimeout(showEvent.timer);
    showEvent.timer = window.setTimeout(() => {
      state.eventMessage = "";
      render();
    }, 2600);
  }

  function createProduct(form) {
    const formData = new FormData(form);
    const product = {
      id: `p-${Date.now()}`,
      title: formData.get("title"),
      price: Number(formData.get("price")),
      category: formData.get("category"),
      condition: formData.get("condition"),
      status: "판매중",
      neighborhood: formData.get("neighborhood"),
      seller: ui("me", "ko"),
      imageKey: formData.get("imageKey"),
      description: formData.get("description"),
      postedAt: ui("justNow", "ko"),
      i18n: {
        en: {
          seller: ui("me", "en"),
          postedAt: ui("justNow", "en"),
        },
      },
    };

    state.products = [product, ...state.products];
    state.chatMessages = {
      ...state.chatMessages,
      [product.id]: [],
    };
    state.selectedId = product.id;
    state.view = "catalog";
    showEvent(ui("productAdded", state.language));
  }

  app.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-action='create-product']");
    const descriptionForm = event.target.closest("[data-action='update-description']");
    const chatForm = event.target.closest("[data-action='send-chat-message']");
    if (!form && !descriptionForm && !chatForm) return;

    event.preventDefault();

    if (form) {
      createProduct(form);
      return;
    }

    if (chatForm) {
      const formData = new FormData(chatForm);
      const id = chatForm.dataset.id;
      const body = String(formData.get("message") || "").trim();
      if (!body) return;

      const message = {
        id: `m-${Date.now()}`,
        role: state.role,
        body,
        timeKey: "justNow",
      };
      state.chatMessages = {
        ...state.chatMessages,
        [id]: [...getChatMessages(id), message],
      };
      showEvent(ui("chatSent", state.language));
      return;
    }

    const formData = new FormData(descriptionForm);
    const id = descriptionForm.dataset.id;
    const description = formData.get("description");
    state.products = state.products.map((product) => {
      if (product.id !== id) return product;
      if (state.language === "en") {
        return {
          ...product,
          i18n: {
            ...(product.i18n || {}),
            en: {
              ...(product.i18n?.en || {}),
              description,
            },
          },
        };
      }

      return { ...product, description };
    });
    showEvent(ui("descriptionSaved", state.language));
  });

  app.addEventListener("input", (event) => {
    const target = event.target;
    if (target.matches("[data-action='search']")) {
      state.filters.query = target.value;
      renderCatalog({ focusSearch: true });
    }
  });

  app.addEventListener("change", (event) => {
    const target = event.target;
    if (target.matches("[data-action='set-status']")) {
      state.filters.status = target.value;
      renderCatalog();
    }
  });

  app.addEventListener("click", (event) => {
    const actionTarget = event.target.closest("[data-action]");
    if (!actionTarget) return;

    const { action, id, category, status, role, language } = actionTarget.dataset;

    if (action === "set-language") {
      state.language = language;
      render();
      return;
    }

    if (action === "set-role") {
      state.role = role;
      if (state.role !== "seller" && state.view === "register") {
        state.view = "catalog";
      }
      render();
      return;
    }

    if (action === "toggle-favorite") {
      if (state.role !== "buyer") return;
      event.stopPropagation();
      if (state.favorites.has(id)) {
        state.favorites.delete(id);
        showEvent(ui("favoriteRemoved", state.language));
      } else {
        state.favorites.add(id);
        showEvent(ui("favoriteAdded", state.language));
      }
      return;
    }

    if (action === "select-product") {
      state.selectedId = id;
      state.view = "catalog";
      render();
      return;
    }

    if (action === "set-category") {
      state.filters.category = category;
      renderCatalog();
      return;
    }

    if (action === "set-product-status") {
      if (state.role !== "seller") return;
      state.products = state.products.map((product) =>
        product.id === id ? { ...product, status } : product,
      );
      showEvent(ui("statusChanged", state.language, optionLabel("statuses", status, state.language)));
      return;
    }

    if (action === "inquiry") {
      if (state.role !== "buyer") return;
      const product = state.products.find((item) => item.id === id);
      showEvent(ui("inquirySent", state.language, productText(product, "title", state.language)));
      return;
    }

    if (action === "go-register") {
      if (state.role !== "seller") return;
      state.view = "register";
      render();
      return;
    }

    if (action === "go-list") {
      state.view = "catalog";
      render();
    }
  });

  render();
})();
