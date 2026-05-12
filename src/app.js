(() => {
  const {
    featureFlags,
    profileHistory,
    sampleChatMessages,
    sampleProducts,
    sampleWantedRequests,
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
    wantedRequests: (sampleWantedRequests || []).map((request) => ({
      ...request,
      i18n: request.i18n ? { ...request.i18n } : undefined,
    })),
    selectedId: sampleProducts[0]?.id ?? null,
    favorites: new Set(),
    filters: {
      query: "",
      category: "all",
      status: "all",
      sellerType: "all",
    },
    translationDraft: null,
    profilePanel: null,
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
        optionLabel("sellerTypes", product.sellerType, state.language),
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
      const matchesSellerType =
        state.filters.sellerType === "all" || product.sellerType === state.filters.sellerType;

      return matchesQuery && matchesCategory && matchesStatus && matchesSellerType;
    });
  }

  function translateChatMessage(body, language) {
    const text = String(body || "").trim();
    const targetLabel = language === "en" ? "한국어" : "English";
    const normalized = text.toLowerCase();
    const dictionary = {
      ko: {
        "안녕하세요": "Hello.",
        "거래 가능": "Is this still available?",
        "오늘": "today",
        "내일": "tomorrow",
        "얼마": "How much is it?",
        "가격": "price",
        "가능할까요": "Would it be possible?",
        "감사합니다": "Thank you.",
      },
      en: {
        hello: "안녕하세요.",
        available: "거래 가능할까요?",
        today: "오늘",
        tomorrow: "내일",
        price: "가격",
        thanks: "감사합니다.",
        "thank you": "감사합니다.",
      },
    };

    const matches = Object.entries(language === "en" ? dictionary.en : dictionary.ko)
      .filter(([keyword]) => normalized.includes(keyword.toLowerCase()))
      .map(([, translation]) => translation);
    const translatedBody = matches.length
      ? [...new Set(matches)].join(" ")
      : language === "en"
        ? `[데모 번역] ${text}`
        : `[Demo translation] ${text}`;

    return {
      body: text,
      translatedBody,
      targetLabel,
    };
  }

  function localizedProfile(profile, language) {
    if (language !== "en") return profile;
    return {
      ...profile,
      ...(profile.i18n?.en || {}),
    };
  }

  function renderProfilePanel() {
    if (!featureFlags.profileHistory || !state.profilePanel) return "";

    const { role, name } = state.profilePanel;
    const profile = localizedProfile(profileHistory[role] || profileHistory.buyer, state.language);
    const trades = profile.trades || [];
    const titleKey = role === "seller" ? "sellerProfile" : "buyerProfile";
    const initials = String(name || ui(role, state.language)).trim().slice(0, 1).toUpperCase();
    const tradeList = trades.length
      ? trades
          .map(
            (trade) => `
              <article class="history-item">
                <div>
                  <strong>${escapeHtml(trade.item)}</strong>
                  <span>${escapeHtml(trade.date)}</span>
                </div>
                <div>
                  <strong>${escapeHtml(trade.price)}</strong>
                  <span>${escapeHtml(trade.status)}</span>
                </div>
              </article>
            `,
          )
          .join("")
      : `<div class="empty-state compact">${escapeHtml(ui("noProducts", state.language))}</div>`;

    return `
      <div class="profile-backdrop" data-action="close-profile">
        <aside class="profile-panel" role="dialog" aria-modal="true" aria-label="${escapeHtml(ui(titleKey, state.language))}" data-action="profile-panel">
          <div class="profile-panel-header">
            <div class="profile-avatar" aria-hidden="true">${escapeHtml(initials)}</div>
            <div>
              <span>${escapeHtml(ui(titleKey, state.language))}</span>
              <h2>${escapeHtml(name)}</h2>
              <p>${escapeHtml(ui("profileDemoNotice", state.language))}</p>
            </div>
            <button class="icon-button" type="button" data-action="close-profile" aria-label="${escapeHtml(ui("close", state.language))}">×</button>
          </div>
          <div class="profile-stats">
            <div class="spec">
              <span>${escapeHtml(ui("tradeCount", state.language))}</span>
              <strong>${escapeHtml(profile.tradeCount)}</strong>
            </div>
            <div class="spec">
              <span>${escapeHtml(ui("responseRate", state.language))}</span>
              <strong>${escapeHtml(profile.responseRate)}</strong>
            </div>
            <div class="spec field-full">
              <span>${escapeHtml(ui("trustScore", state.language))}</span>
              <strong>${escapeHtml(profile.rating)}</strong>
            </div>
          </div>
          <section class="profile-section">
            <h3>${escapeHtml(ui("recentReview", state.language))}</h3>
            <p>${escapeHtml(profile.review)}</p>
          </section>
          <section class="profile-section">
            <h3>${escapeHtml(ui("previousTrades", state.language))}</h3>
            <div class="history-list">${tradeList}</div>
          </section>
        </aside>
      </div>
    `;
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
      ${renderProfilePanel()}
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
          wantedRequests: state.wantedRequests,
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
          translationDraft: state.translationDraft,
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
      sellerType: formData.get("sellerType") || "foreign",
      imageKey: formData.get("imageKey"),
      description: formData.get("description"),
      postedAt: ui("justNow", "ko"),
      productInfo: {
        originCountry: formData.get("originCountry"),
        originalPrice: Number(formData.get("originalPrice") || 0),
        brandModel: formData.get("brandModel"),
        purchasePeriod: formData.get("purchasePeriod"),
        source: formData.get("productInfoSource"),
      },
      salePlan: {
        availableFrom: formData.get("availableFrom"),
        sellBy: formData.get("sellBy"),
        reserveEarly: formData.get("reserveEarly") === "on",
      },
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
    const wantedForm = event.target.closest("[data-action='create-wanted-request']");
    const descriptionForm = event.target.closest("[data-action='update-description']");
    const chatForm = event.target.closest("[data-action='send-chat-message']");
    if (!form && !wantedForm && !descriptionForm && !chatForm) return;

    event.preventDefault();

    if (form) {
      createProduct(form);
      return;
    }

    if (wantedForm) {
      const formData = new FormData(wantedForm);
      const request = {
        id: `w-${Date.now()}`,
        item: String(formData.get("item") || "").trim(),
        neededBy: formData.get("neededBy"),
        stayUntil: formData.get("stayUntil"),
        note: String(formData.get("note") || "").trim(),
      };
      if (!request.item || !request.neededBy) return;
      state.wantedRequests = [request, ...state.wantedRequests];
      showEvent(ui("wantedRequestAdded", state.language));
      return;
    }

    if (chatForm) {
      const formData = new FormData(chatForm);
      const id = chatForm.dataset.id;
      const body = String(formData.get("message") || "").trim();
      if (!body) return;
      const useTranslation = formData.get("useTranslation") === "on";
      const translation =
        useTranslation && state.translationDraft?.productId === id && state.translationDraft.body === body
          ? state.translationDraft
          : useTranslation
            ? translateChatMessage(body, state.language)
            : null;

      const message = {
        id: `m-${Date.now()}`,
        role: state.role,
        body: translation?.translatedBody || body,
        originalBody: translation ? body : undefined,
        timeKey: "justNow",
      };
      state.chatMessages = {
        ...state.chatMessages,
        [id]: [...getChatMessages(id), message],
      };
      state.translationDraft = null;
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

    if (target.matches("[data-action='set-seller-type']")) {
      state.filters.sellerType = target.value;
      renderCatalog();
    }
  });

  app.addEventListener("click", (event) => {
    const actionTarget = event.target.closest("[data-action]");
    if (!actionTarget) return;

    const { action, id, category, status, role, language, profileRole, profileName } = actionTarget.dataset;

    if (action === "profile-panel") {
      return;
    }

    if (action === "open-profile") {
      state.profilePanel = {
        role: profileRole === "seller" ? "seller" : "buyer",
        name: profileName || ui(profileRole, state.language),
      };
      render();
      return;
    }

    if (action === "close-profile") {
      state.profilePanel = null;
      render();
      return;
    }

    if (action === "set-language") {
      state.language = language;
      state.translationDraft = null;
      render();
      return;
    }

    if (action === "set-role") {
      state.role = role;
      state.translationDraft = null;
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
      state.translationDraft = null;
      render();
      return;
    }

    if (action === "translate-chat-message") {
      const chatForm = actionTarget.closest("[data-action='send-chat-message']");
      const formData = new FormData(chatForm);
      const body = String(formData.get("message") || "").trim();
      if (!body) {
        showEvent(ui("translationNeedsText", state.language));
        return;
      }
      state.translationDraft = {
        productId: chatForm.dataset.id,
        ...translateChatMessage(body, state.language),
      };
      showEvent(ui("translationReady", state.language));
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

    if (action === "pre-reserve") {
      if (state.role !== "buyer") return;
      showEvent(ui("preReserveSent", state.language));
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
