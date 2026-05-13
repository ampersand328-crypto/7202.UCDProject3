(() => {
  const {
    featureFlags,
    sampleProducts,
    renderDetailView,
    renderListView,
    renderRegisterView,
    reviewsStore,
    chatStore,
    chatTranslate,
    escrowStore,
    format,
    languages,
    roles,
  } = window.TradeDemo;
  const { appText, escapeHtml, formatPrice, optionLabel, productText, ui, badgeLabel } = format;

  const spinUi = {
    overlay: null,
    payload: null,
    prize: null,
    spinning: false,
  };

  function tearDownSpin() {
    if (spinUi.overlay) {
      document.body.style.overflow = "";
    }
    spinUi.overlay?.remove();
    spinUi.overlay = null;
    spinUi.payload = null;
    spinUi.prize = null;
    spinUi.spinning = false;
  }

  function finalizeSpinReview(language) {
    const payload = spinUi.payload;
    const prize = spinUi.prize;
    if (!payload || prize == null) return;

    const snapshot = reviewsStore.readState();
    const result = reviewsStore.submitReview(snapshot, payload, prize);
    tearDownSpin();

    if (!result.ok && result.reason === "duplicate") {
      showEvent(ui("reviewDuplicate", language));
      return;
    }

    if (!result.ok) {
      render();
      return;
    }

    const formatted = formatPrice(result.wonEarned, language);
    showEvent(`${ui("reviewSubmitted", language)} ${ui("reviewWheelWalletLine", language, formatted)}`);
  }

  function attachSpinWheel(overlay, language) {
    const platter = overlay.querySelector(".spin-wheel-platter");
    const spinBtn = overlay.querySelector("[data-action='spin-wheel-start']");
    const collectBtn = overlay.querySelector("[data-action='spin-wheel-collect']");
    const actionsBlock = overlay.querySelector(".spin-actions");
    const resultPanel = overlay.querySelector(".spin-result-panel");
    const amountEl = overlay.querySelector(".spin-result-amount");

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    const spinMs = prefersReduced ? 0 : 3800;
    platter.style.transition =
      spinMs === 0 ? "none" : `transform ${spinMs}ms cubic-bezier(0.12, 0.72, 0.12, 1)`;

    spinBtn.addEventListener("click", () => {
      if (!spinUi.payload || spinUi.spinning || spinUi.prize != null) return;
      spinUi.spinning = true;
      spinBtn.disabled = true;
      spinBtn.textContent = ui("spinWheelSpinning", language);

      const prize =
        Math.floor(
          Math.random() * (reviewsStore.MAX_SPIN_WON - reviewsStore.MIN_SPIN_WON + 1),
        ) + reviewsStore.MIN_SPIN_WON;
      spinUi.prize = prize;

      const prev = Number(platter.dataset.rotation || 0);
      const bump =
        spinMs === 0 ? 0 : 360 * (6 + Math.floor(Math.random() * 5)) + Math.random() * 360;
      const next = prev + bump;
      platter.dataset.rotation = String(next);

      let safetyTimer = null;
      let settled = false;
      const reveal = () => {
        if (settled) return;
        settled = true;
        if (safetyTimer != null) {
          window.clearTimeout(safetyTimer);
          safetyTimer = null;
        }
        platter.removeEventListener("transitionend", done);

        amountEl.textContent = formatPrice(prize, language);
        resultPanel.hidden = false;
        actionsBlock.hidden = true;
        spinUi.spinning = false;
        collectBtn.focus();
      };

      const done = (event) => {
        if (event.propertyName !== "transform") return;
        reveal();
      };

      if (spinMs === 0) {
        platter.style.transform = `rotate(${next}deg)`;
        reveal();
        return;
      }

      requestAnimationFrame(() => {
        platter.style.transform = `rotate(${next}deg)`;
      });

      platter.addEventListener("transitionend", done);
      safetyTimer = window.setTimeout(reveal, spinMs + 450);
    });

    collectBtn.addEventListener("click", () => finalizeSpinReview(language));
  }

  function openSpinWheel(payload, language) {
    tearDownSpin();
    spinUi.payload = payload;

    const wrap = document.createElement("div");
    wrap.innerHTML = `
      <div class="spin-overlay" role="dialog" aria-modal="true" aria-labelledby="spin-wheel-title">
        <div class="spin-modal prototype-addon">
          <h2 id="spin-wheel-title">${escapeHtml(ui("spinWheelTitle", language))}</h2>
          <p class="spin-modal-sub">${escapeHtml(ui("spinWheelSub", language))}</p>
          <div class="spin-stage" aria-hidden="true">
            <div class="spin-pointer"></div>
            <div class="spin-wheel-platter" data-rotation="0"></div>
            <div class="spin-hub">₩</div>
          </div>
          <div class="spin-actions">
            <button type="button" class="primary-button spin-go" data-action="spin-wheel-start">
              ${escapeHtml(ui("spinWheelButton", language))}
            </button>
          </div>
          <div class="spin-result-panel" hidden>
            <p class="spin-result-label">${escapeHtml(ui("spinWheelYouWon", language))}</p>
            <p class="spin-result-amount"></p>
            <button type="button" class="primary-button" data-action="spin-wheel-collect">
              ${escapeHtml(ui("spinWheelCollect", language))}
            </button>
          </div>
        </div>
      </div>
    `.trim();

    spinUi.overlay = wrap.firstElementChild;
    document.body.appendChild(spinUi.overlay);
    document.body.style.overflow = "hidden";
    attachSpinWheel(spinUi.overlay, language);
    spinUi.overlay.querySelector("[data-action='spin-wheel-start']")?.focus();
  }

  const state = {
    language: "ko",
    role: "buyer",
    view: "catalog",
    products: sampleProducts.map((product) => ({ ...product })),
    selectedId: sampleProducts[0]?.id ?? null,
    favorites: new Set(),
    filters: {
      query: "",
      category: "all",
      status: "all",
    },
    eventMessage: "",
    pendingChatFocus: null,
  };

  const app = document.querySelector("#app");

  function getSelectedProduct() {
    return state.products.find((product) => product.id === state.selectedId) ?? null;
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
    const reviewState = reviewsStore.readState();
    const topTrustBadges =
      featureFlags.userBadges && window.TradeDemo.getSellerBadges
        ? (() => {
            const ids =
              state.role === "buyer"
                ? window.TradeDemo.buyerDemoBadgeIds ?? []
                : window.TradeDemo.getSellerBadges(ui("me", "ko"));
            if (!ids.length) return "";
            const ariaLabel =
              state.role === "buyer"
                ? ui("buyerBadgesAria", state.language)
                : ui("sellerSelfBadgesAria", state.language);
            const chips = ids
              .map(
                (id) =>
                  `<span class="trust-badge trust-badge--top">${escapeHtml(badgeLabel(id, state.language))}</span>`,
              )
              .join("");
            return `<div class="top-trust-badges prototype-addon prototype-addon--tight" role="group" aria-label="${escapeHtml(ariaLabel)}">${chips}</div>`;
          })()
        : "";

    const buyerWalletBadge =
      state.role === "buyer"
        ? `<div class="buyer-points-pill wallet-pill prototype-addon prototype-addon--tight" role="group" aria-live="polite" aria-label="${escapeHtml(`${ui("buyerWallet", state.language)} ${formatPrice(reviewState.balanceWon, state.language)}. ${ui("buyerWalletCaption", state.language)}`)}" title="${escapeHtml(ui("buyerWalletCaption", state.language))}">
            <span class="buyer-points-label">${escapeHtml(ui("buyerWallet", state.language))}</span>
            <strong class="buyer-points-value">${escapeHtml(formatPrice(reviewState.balanceWon, state.language))}</strong>
          </div>`
        : "";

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
            ? `<button class="nav-button nav-button--prototype-addon ${state.view === "register" ? "is-active" : ""}" type="button" data-action="go-register">${escapeHtml(ui("register", state.language))}</button>`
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
          <div class="top-actions">${languageSwitch}${roleSwitch}${topTrustBadges}${buyerWalletBadge}${nav}</div>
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

    const selectedProduct = getSelectedProduct();
    const reviewState = reviewsStore.readState();
    const sellerKey = selectedProduct ? reviewsStore.sellerKeyFromProduct(selectedProduct) : "";
    const sellerAggregate =
      selectedProduct && sellerKey
        ? reviewsStore.getSellerAggregate(reviewState, sellerKey)
        : null;
    const hasReviewedProduct = selectedProduct
      ? reviewsStore.hasReviewedProduct(reviewState, selectedProduct.id)
      : false;
    const chatThread =
      selectedProduct && chatStore && featureFlags.chatTranslation && featureFlags.inquiryIntent
        ? chatStore.getThread(selectedProduct.id)
        : [];

    const escrowSnapshot =
      selectedProduct && escrowStore && featureFlags.escrowPayments
        ? escrowStore.getRecord(selectedProduct.id)
        : null;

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
          product: selectedProduct,
          isFavorite: state.favorites.has(state.selectedId),
          eventMessage: state.eventMessage,
          role: state.role,
          language: state.language,
          sellerAggregate,
          hasReviewedProduct,
          sellerKey,
          chatThread,
          escrowSnapshot,
        })}
      </div>
    `);

    const focusPid = state.pendingChatFocus;
    if (focusPid) {
      state.pendingChatFocus = null;
      window.requestAnimationFrame(() => {
        const root = app.querySelector(`#chat-panel-${focusPid}`);
        root?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        root?.querySelector("textarea")?.focus();
      });
    }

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
    state.selectedId = product.id;
    state.view = "catalog";
    showEvent(ui("productAdded", state.language));
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  async function handleReviewSubmit(form) {
    const productId = form.dataset.productId;
    const sellerKey = form.dataset.sellerKey;
    const formData = new FormData(form);
    const quality = Number(formData.get("quality"));
    const communication = Number(formData.get("communication"));
    const transparency = Number(formData.get("transparency"));
    const comment = String(formData.get("comment") ?? "").trim();
    const photoField = formData.get("photo");

    let photoDataUrl = null;
    if (photoField && typeof photoField === "object" && photoField.size > 0) {
      try {
        photoDataUrl = await readFileAsDataURL(photoField);
      } catch {
        showEvent(ui("reviewPhotoReadError", state.language));
        return;
      }
    }

    const snapshot = reviewsStore.readState();
    if (reviewsStore.hasReviewedProduct(snapshot, productId)) {
      showEvent(ui("reviewDuplicate", state.language));
      return;
    }

    const scores = [quality, communication, transparency];
    if (
      scores.some(
        (value) =>
          Number.isNaN(value) ||
          value < reviewsStore.LIKERT_MIN ||
          value > reviewsStore.LIKERT_MAX ||
          !Number.isInteger(value),
      )
    ) {
      return;
    }

    openSpinWheel(
      {
        sellerKey,
        productId,
        quality,
        communication,
        transparency,
        comment,
        photoDataUrl,
      },
      state.language,
    );
  }

  app.addEventListener("submit", (event) => {
    const chatForm = event.target.closest("[data-action='send-chat']");
    if (chatForm) {
      event.preventDefault();
      if (!featureFlags.chatTranslation || !featureFlags.inquiryIntent || !chatStore || !chatTranslate) {
        return;
      }
      const productId = chatForm.dataset.productId;
      const body = String(new FormData(chatForm).get("body") ?? "").trim();
      if (!body) return;

      const paired = chatTranslate.pairMessage(body);
      chatStore.appendMessage(productId, {
        id: `m-${Date.now()}`,
        senderRole: state.role,
        createdAt: new Date().toISOString(),
        ...paired,
      });
      chatForm.reset();
      showEvent(ui("chatSent", state.language));
      window.requestAnimationFrame(() => {
        app.querySelector(`#chat-panel-${productId} textarea`)?.focus();
      });
      return;
    }

    const reviewForm = event.target.closest("[data-action='submit-review']");
    if (reviewForm) {
      event.preventDefault();
      handleReviewSubmit(reviewForm);
      return;
    }

    const form = event.target.closest("[data-action='create-product']");
    const descriptionForm = event.target.closest("[data-action='update-description']");
    if (!form && !descriptionForm) return;

    event.preventDefault();

    if (form) {
      createProduct(form);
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
    if (target.matches("[data-action='review-photo-preview']")) {
      const file = target.files?.[0];
      const wrap = target.closest("form")?.querySelector(".review-photo-preview");
      const img = wrap?.querySelector("img");
      if (!wrap || !img) return;
      if (!file) {
        wrap.hidden = true;
        img.removeAttribute("src");
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        img.src = reader.result;
        wrap.hidden = false;
      };
      reader.readAsDataURL(file);
      return;
    }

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

    if (featureFlags.escrowPayments && escrowStore) {
      if (action === "escrow-start-checkout") {
        if (state.role !== "buyer") return;
        const r = escrowStore.buyerStartCheckout(id);
        if (r.ok) showEvent(ui("escrowToastCheckout", state.language));
        else render();
        return;
      }
      if (action === "escrow-pay-complete") {
        if (state.role !== "buyer") return;
        const r = escrowStore.buyerCompletePayment(id);
        if (r.ok) showEvent(ui("escrowToastPaid", state.language));
        else render();
        return;
      }
      if (action === "escrow-seller-delivered") {
        if (state.role !== "seller") return;
        const r = escrowStore.sellerMarkDelivered(id);
        if (r.ok) showEvent(ui("escrowToastDelivered", state.language));
        else render();
        return;
      }
      if (action === "escrow-buyer-confirm") {
        if (state.role !== "buyer") return;
        const r = escrowStore.buyerConfirmRelease(id);
        if (r.ok) showEvent(ui("escrowToastConfirmed", state.language));
        else render();
        return;
      }
      if (action === "escrow-buyer-return") {
        if (state.role !== "buyer") return;
        const r = escrowStore.buyerRequestReturn(id);
        if (r.ok) showEvent(ui("escrowToastReturn", state.language));
        else render();
        return;
      }
      if (action === "escrow-return-shipped") {
        if (state.role !== "buyer") return;
        const r = escrowStore.buyerMarkReturnShipped(id);
        if (r.ok) showEvent(ui("escrowToastReturnShipped", state.language));
        else render();
        return;
      }
      if (action === "escrow-seller-return-received") {
        if (state.role !== "seller") return;
        const r = escrowStore.sellerConfirmReturnReceived(id);
        if (r.ok) showEvent(ui("escrowToastRefund", state.language));
        else render();
        return;
      }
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
      if (featureFlags.chatTranslation && featureFlags.inquiryIntent && chatStore) {
        state.pendingChatFocus = id;
        showEvent(ui("chatOpened", state.language));
      } else {
        showEvent(ui("inquirySent", state.language, productText(product, "title", state.language)));
      }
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
