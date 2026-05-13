(() => {
  const { featureFlags, format, reviewsStore, statuses, statusCopy, chatTranslate } = window.TradeDemo;
  const {
    escapeHtml,
    formatPrice,
    getImage,
    optionLabel,
    productText,
    statusClass,
    ui,
    badgeLabel,
  } = format;

  function formatOneDecimal(value) {
    return (Math.round(Number(value) * 10) / 10).toFixed(1);
  }

  function starsFromAverage(avg) {
    const scaled = (Number(avg) + 5) / 2;
    const rounded = Math.min(5, Math.max(0, Math.round(scaled)));
    return `${"★".repeat(rounded)}${"☆".repeat(5 - rounded)}`;
  }

  function renderLikertRow(fieldName, labelKey, language) {
    const label = ui(labelKey, language);
    const { LIKERT_MIN: likMin, LIKERT_MAX: likMax } = reviewsStore;
    const options = [];
    for (let v = likMin; v <= likMax; v++) {
      options.push(`<option value="${v}">${v}</option>`);
    }
    return `
      <label class="field likert-field">
        <span>${escapeHtml(label)}</span>
        <select name="${fieldName}" required aria-label="${escapeHtml(ui("ratingScaleAria", language, label))}">
          <option value="" disabled selected>${escapeHtml(ui("likertLow", language))} → ${escapeHtml(ui("likertHigh", language))}</option>
          ${options.join("")}
        </select>
      </label>
    `;
  }

  function renderSellerTrustBadges(sellerKey, language) {
    if (!featureFlags.userBadges || !window.TradeDemo.getSellerBadges) return "";
    const ids = window.TradeDemo.getSellerBadges(sellerKey);
    if (!ids.length) return "";
    const chips = ids
      .map(
        (id) =>
          `<span class="trust-badge trust-badge--seller">${escapeHtml(badgeLabel(id, language))}</span>`,
      )
      .join("");
    return `<div class="seller-badge-row" role="group" aria-label="${escapeHtml(ui("sellerBadgesAria", language))}">${chips}</div>`;
  }

  function renderSellerRating(product, sellerAggregate, language) {
    const sellerName = escapeHtml(productText(product, "seller", language));
    const sellerKeyCanon = product.seller ?? "";
    const badgesHtml = renderSellerTrustBadges(sellerKeyCanon, language);
    const trustAddon =
      sellerAggregate || badgesHtml.trim() !== "" ? " prototype-addon" : "";

    if (!sellerAggregate) {
      return `
        <div class="seller-meta-block${trustAddon}">
          <div class="detail-meta seller-meta-row">
            ${escapeHtml(ui("sellerPrefix", language))} ${sellerName}
            <span class="seller-rating-muted" title="${escapeHtml(ui("noReviewsYet", language))}">— ${escapeHtml(ui("noReviewsYet", language))}</span>
          </div>
          ${badgesHtml}
        </div>
      `;
    }

    const score = formatOneDecimal(sellerAggregate.overall);
    const stars = starsFromAverage(sellerAggregate.overall);
    const breakdownRows = `
      <div class="popover-rows">
        <div class="popover-row">
          <span>${escapeHtml(ui("reviewQuality", language))}</span>
          <strong>${formatOneDecimal(sellerAggregate.quality)}</strong>
        </div>
        <div class="popover-row">
          <span>${escapeHtml(ui("reviewCommunication", language))}</span>
          <strong>${formatOneDecimal(sellerAggregate.communication)}</strong>
        </div>
        <div class="popover-row">
          <span>${escapeHtml(ui("reviewTransparency", language))}</span>
          <strong>${formatOneDecimal(sellerAggregate.transparency)}</strong>
        </div>
      </div>
    `;

    const recent = sellerAggregate.reviews.slice(0, 5).map((review) => {
      const avg = (review.quality + review.communication + review.transparency) / 3;
      const safeComment = escapeHtml(review.comment || "");
      const snippet = safeComment.slice(0, 96);
      const photo =
        review.photoDataUrl
          ? `<span class="review-mini-photo"><img src="${review.photoDataUrl}" alt="" /></span>`
          : "";
      const photoBadge =
        review.photoDataUrl
          ? `<span class="mini-photo-badge">${escapeHtml(ui("reviewPhotoBadge", language))}</span>`
          : "";
      return `
        <li class="review-mini">
          <div class="review-mini-head">
            <span class="review-mini-stars" aria-hidden="true">${starsFromAverage(avg)}</span>
            ${photoBadge}
            ${photo}
          </div>
          <p class="review-mini-text">${snippet || "—"}</p>
        </li>
      `;
    });

    return `
      <div class="seller-meta-block${trustAddon}">
        <div class="detail-meta seller-meta-row">
          ${escapeHtml(ui("sellerPrefix", language))} ${sellerName}
          <span class="seller-rating-wrap">
            <span class="seller-rating-trigger" tabindex="0">
              <span class="seller-rating-score">${score}</span>
              <span class="seller-rating-stars" aria-hidden="true">${stars}</span>
              <span class="seller-rating-count">(${sellerAggregate.count})</span>
            </span>
            <span id="seller-rating-tip-${product.id}" class="visually-hidden">${escapeHtml(ui("sellerRatingTooltip", language))}</span>
            <div class="seller-rating-popover" role="tooltip">
              <div class="popover-title">${escapeHtml(ui("sellerRating", language))}</div>
              <div class="popover-sub">${escapeHtml(ui("reviewBreakdown", language))}</div>
              ${breakdownRows}
              <div class="popover-sub">${escapeHtml(ui("recentReviews", language))}</div>
              <ul class="review-mini-list">${recent.join("")}</ul>
            </div>
          </span>
        </div>
        ${badgesHtml}
      </div>
    `;
  }

  function renderBuyerReviewSection(product, language, hasReviewedProduct, sellerKey) {
    if (!sellerKey) return "";

    if (hasReviewedProduct) {
      return `
        <section class="detail-section review-section prototype-addon">
          <h3>${escapeHtml(ui("reviewSectionTitle", language))}</h3>
          <p class="reviewed-note">${escapeHtml(ui("reviewedBadge", language))}</p>
        </section>
      `;
    }

    const { MIN_SPIN_WON, MAX_SPIN_WON } = reviewsStore;

    return `
      <section class="detail-section review-section prototype-addon">
        <h3>${escapeHtml(ui("reviewSectionTitle", language))}</h3>
        <p class="review-hint">${escapeHtml(ui("reviewSectionHint", language))}</p>
        <p class="review-wheel-range-hint">${escapeHtml(ui("reviewWheelRangeHint", language, MIN_SPIN_WON, MAX_SPIN_WON))}</p>
        <form class="review-form" data-action="submit-review" data-product-id="${escapeHtml(product.id)}" data-seller-key="${escapeHtml(sellerKey)}">
          ${renderLikertRow("quality", "reviewQuality", language)}
          ${renderLikertRow("communication", "reviewCommunication", language)}
          ${renderLikertRow("transparency", "reviewTransparency", language)}
          <label class="field">
            <span>${escapeHtml(ui("reviewOptionalComment", language))}</span>
            <textarea name="comment" maxlength="600" placeholder="${escapeHtml(ui("reviewPlaceholder", language))}"></textarea>
          </label>
          <label class="field">
            <span>${escapeHtml(ui("reviewPhotoLabel", language))}</span>
            <input type="file" name="photo" accept="image/*" data-action="review-photo-preview" />
            <div class="review-photo-preview" hidden>
              <img alt="" />
            </div>
          </label>
          <div class="form-actions review-submit-row">
            <button class="primary-button" type="submit">${escapeHtml(ui("reviewSubmit", language))}</button>
            <div class="review-submit-nudge" role="note">
              <span class="review-gift-mark" aria-hidden="true">🎡</span>
              <div class="review-submit-nudge-copy">
                <strong class="review-submit-nudge-title">${escapeHtml(ui("reviewSubmitNudgeTitle", language))}</strong>
                <span class="review-submit-nudge-body">${escapeHtml(ui("reviewSubmitNudgeBody", language))}</span>
              </div>
            </div>
          </div>
        </form>
      </section>
    `;
  }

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
      <div class="prototype-addon prototype-addon--inline seller-status-addon">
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

  function renderChatSection(product, role, language, chatThread) {
    if (!featureFlags.chatTranslation || !featureFlags.inquiryIntent || !chatTranslate) return "";

    const bubbles = (chatThread || []).map((msg) => {
      const body = escapeHtml(chatTranslate.textForViewer(msg, language));
      const mine = msg.senderRole === role;
      return `
        <div class="chat-bubble ${mine ? "is-mine" : "is-theirs"}">
          <p>${body}</p>
        </div>
      `;
    });

    const empty =
      !chatThread?.length
        ? `<p class="chat-empty">${escapeHtml(ui("chatEmpty", language))}</p>`
        : "";

    return `
      <section id="chat-panel-${escapeHtml(product.id)}" class="detail-section chat-panel prototype-addon" aria-label="${escapeHtml(ui("chatHeading", language))}">
        <h3>${escapeHtml(ui("chatHeading", language))}</h3>
        <p class="chat-hint">${escapeHtml(ui("chatHint", language))}</p>
        <div class="chat-thread" role="log">${empty}${bubbles.join("")}</div>
        <form class="chat-compose" data-action="send-chat" data-product-id="${escapeHtml(product.id)}">
          <label class="field">
            <span>${escapeHtml(ui("chatComposeLabel", language))}</span>
            <textarea name="body" required maxlength="600" rows="3" placeholder="${escapeHtml(ui("chatPlaceholder", language))}"></textarea>
          </label>
          <div class="form-actions">
            <button class="primary-button" type="submit">${escapeHtml(ui("chatSend", language))}</button>
          </div>
        </form>
      </section>
    `;
  }

  function formatEscrowTs(ts, language) {
    if (ts == null || typeof ts !== "number") return "";
    return new Date(ts).toLocaleString(language === "en" ? "en-US" : "ko-KR", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  function renderEscrowPanel(product, role, language, escrow) {
    if (!featureFlags.escrowPayments || !window.TradeDemo.escrowStore || !escrow) return "";
    const { PHASE } = window.TradeDemo.escrowStore;
    const phase = escrow.phase;
    const pid = escapeHtml(product.id);

    const head = `
      <section class="detail-section escrow-panel prototype-addon" aria-label="${escapeHtml(ui("escrowPanelTitle", language))}">
        <h3>${escapeHtml(ui("escrowPanelTitle", language))}</h3>
        <p class="escrow-blurb">${escapeHtml(ui("escrowIntro", language))}</p>
    `;

    let statusHtml = "";
    let actionsHtml = "";

    if (phase === PHASE.NONE) {
      statusHtml =
        role === "buyer"
          ? `<p>${escapeHtml(ui("escrowStatusNoneBuyer", language))}</p>`
          : `<p>${escapeHtml(ui("escrowStatusNoneSeller", language))}</p>`;
      if (role === "buyer") {
        actionsHtml = `<div class="detail-actions"><button type="button" class="primary-button" data-action="escrow-start-checkout" data-id="${pid}">${escapeHtml(ui("escrowBtnStartCheckout", language))}</button></div>`;
      }
    } else if (phase === PHASE.PAYMENT_PENDING) {
      statusHtml =
        role === "buyer"
          ? `<p>${escapeHtml(ui("escrowStatusPaymentPendingBuyer", language))}</p>`
          : `<p>${escapeHtml(ui("escrowStatusPaymentPendingSeller", language))}</p>`;
      if (role === "buyer") {
        actionsHtml = `<div class="detail-actions"><button type="button" class="primary-button" data-action="escrow-pay-complete" data-id="${pid}">${escapeHtml(ui("escrowBtnPayDemo", language))}</button></div>`;
      }
    } else if (phase === PHASE.IN_ESCROW) {
      statusHtml =
        role === "buyer"
          ? `<p>${escapeHtml(ui("escrowStatusInEscrowBuyer", language))}</p>`
          : `<p>${escapeHtml(ui("escrowStatusInEscrowSeller", language))}</p>`;
      if (role === "seller") {
        actionsHtml = `<div class="detail-actions"><button type="button" class="primary-button" data-action="escrow-seller-delivered" data-id="${pid}">${escapeHtml(ui("escrowBtnSellerDelivered", language))}</button></div>`;
      }
    } else if (phase === PHASE.AWAITING_CONFIRM) {
      const when = formatEscrowTs(escrow.confirmDeadline, language);
      statusHtml =
        role === "buyer"
          ? `<p>${escapeHtml(ui("escrowStatusAwaitingBuyer", language))}</p><p class="escrow-deadline">${escapeHtml(ui("escrowDeadlineLine", language, when))}</p><p class="escrow-note">${escapeHtml(ui("escrowAutoReleaseNote", language))}</p>`
          : `<p>${escapeHtml(ui("escrowStatusAwaitingSeller", language))}</p><p class="escrow-deadline">${escapeHtml(ui("escrowDeadlineLine", language, when))}</p>`;
      if (role === "buyer") {
        actionsHtml = `<div class="detail-actions escrow-buyer-confirm-row">
          <button type="button" class="primary-button" data-action="escrow-buyer-confirm" data-id="${pid}">${escapeHtml(ui("escrowBtnBuyerConfirm", language))}</button>
          <button type="button" class="ghost-button" data-action="escrow-buyer-return" data-id="${pid}">${escapeHtml(ui("escrowBtnBuyerReturn", language))}</button>
        </div>`;
      }
    } else if (phase === PHASE.RELEASED_SELLER) {
      const auto = Boolean(escrow.autoReleased);
      statusHtml =
        role === "buyer"
          ? `<p>${escapeHtml(auto ? ui("escrowReleasedBuyerAuto", language) : ui("escrowReleasedBuyer", language))}</p>`
          : `<p>${escapeHtml(auto ? ui("escrowReleasedSellerAuto", language) : ui("escrowReleasedSeller", language))}</p>`;
    } else if (phase === PHASE.RETURN_REQUESTED) {
      statusHtml =
        role === "buyer"
          ? `<p>${escapeHtml(ui("escrowReturnRequestedBuyer", language))}</p>`
          : `<p>${escapeHtml(ui("escrowReturnRequestedSeller", language))}</p>`;
      if (role === "buyer") {
        actionsHtml = `<div class="detail-actions"><button type="button" class="primary-button" data-action="escrow-return-shipped" data-id="${pid}">${escapeHtml(ui("escrowBtnReturnShipped", language))}</button></div>`;
      }
    } else if (phase === PHASE.RETURN_IN_TRANSIT) {
      statusHtml =
        role === "buyer"
          ? `<p>${escapeHtml(ui("escrowReturnTransitBuyer", language))}</p>`
          : `<p>${escapeHtml(ui("escrowReturnTransitSeller", language))}</p>`;
      if (role === "seller") {
        actionsHtml = `<div class="detail-actions"><button type="button" class="primary-button" data-action="escrow-seller-return-received" data-id="${pid}">${escapeHtml(ui("escrowBtnSellerReturnReceived", language))}</button></div>`;
      }
    } else if (phase === PHASE.REFUNDED_BUYER) {
      statusHtml =
        role === "buyer"
          ? `<p>${escapeHtml(ui("escrowRefundedBuyer", language))}</p>`
          : `<p>${escapeHtml(ui("escrowRefundedSeller", language))}</p>`;
    }

    return `${head}
        ${statusHtml}
        ${actionsHtml}
      </section>
    `;
  }

  function renderDetailView({
    product,
    isFavorite,
    eventMessage,
    role,
    language,
    sellerAggregate,
    hasReviewedProduct,
    sellerKey,
    chatThread,
    escrowSnapshot,
  }) {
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
        ? `<div class="detail-actions prototype-addon">${inquiryButton}${favoriteButton}</div>`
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

    const buyerReviewSection =
      role === "buyer" ? renderBuyerReviewSection(product, language, hasReviewedProduct, sellerKey) : "";

    const chatSection = renderChatSection(product, role, language, chatThread);

    const escrowSection = renderEscrowPanel(product, role, language, escrowSnapshot);

    return `
      <aside class="panel detail-panel" aria-label="${escapeHtml(ui("productStatus", language))}">
        <div class="detail-image">
          <img src="${image.src}" alt="${escapeHtml(productText(product, "title", language))}" />
        </div>
        <div class="detail-body">
          <div class="detail-title-row">
            <div>
              <h2 class="detail-title">${escapeHtml(productText(product, "title", language))}</h2>
              <div class="detail-meta detail-meta-line">${escapeHtml(productText(product, "neighborhood", language))}</div>
              ${renderSellerRating(product, sellerAggregate, language)}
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
          ${escrowSection}
          ${buyerDescription}
          ${sellerDescription}
          ${buyerActions}
          ${chatSection}
          ${buyerReviewSection}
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
