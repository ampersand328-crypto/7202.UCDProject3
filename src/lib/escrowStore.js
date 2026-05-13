(() => {
  const STORAGE_KEY = "tradeDemo.escrow.v1";

  /** @typedef {'none'|'payment_pending'|'in_escrow'|'awaiting_buyer_confirm'|'released_to_seller'|'return_requested'|'return_in_transit'|'refunded_to_buyer'} EscrowPhase */

  const PHASE = {
    NONE: /** @type {const} */ ("none"),
    PAYMENT_PENDING: /** @type {const} */ ("payment_pending"),
    IN_ESCROW: /** @type {const} */ ("in_escrow"),
    AWAITING_CONFIRM: /** @type {const} */ ("awaiting_buyer_confirm"),
    RELEASED_SELLER: /** @type {const} */ ("released_to_seller"),
    RETURN_REQUESTED: /** @type {const} */ ("return_requested"),
    RETURN_IN_TRANSIT: /** @type {const} */ ("return_in_transit"),
    REFUNDED_BUYER: /** @type {const} */ ("refunded_to_buyer"),
  };

  const CONFIRM_DEADLINE_MS = 3 * 24 * 60 * 60 * 1000;

  /** @param {string} productId */
  function emptyRecord(productId) {
    return {
      productId,
      phase: PHASE.NONE,
      paidAt: null,
      deliveredAt: null,
      confirmDeadline: null,
      autoReleased: false,
      updatedAt: null,
    };
  }

  function readAll() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeAll(map) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  }

  function saveRecord(record) {
    const map = readAll();
    map[record.productId] = { ...record, updatedAt: Date.now() };
    writeAll(map);
    return map[record.productId];
  }

  /** Apply auto-release after confirmation window (3 days). */
  function maybeAutoRelease(record) {
    if (
      record.phase !== PHASE.AWAITING_CONFIRM ||
      typeof record.confirmDeadline !== "number" ||
      Date.now() < record.confirmDeadline
    ) {
      return record;
    }
    return saveRecord({
      ...record,
      phase: PHASE.RELEASED_SELLER,
      autoReleased: true,
    });
  }

  /** @param {string} productId */
  function getRecord(productId) {
    const map = readAll();
    let row = map[productId];
    if (!row || typeof row !== "object") return emptyRecord(productId);
    row = maybeAutoRelease(row);
    return row;
  }

  function buyerStartCheckout(productId) {
    let row = getRecord(productId);
    if (row.phase !== PHASE.NONE) return { ok: false, record: row };
    row = saveRecord({
      ...emptyRecord(productId),
      phase: PHASE.PAYMENT_PENDING,
    });
    return { ok: true, record: row };
  }

  function buyerCompletePayment(productId) {
    let row = getRecord(productId);
    if (row.phase !== PHASE.PAYMENT_PENDING) return { ok: false, record: row };
    row = saveRecord({
      ...row,
      phase: PHASE.IN_ESCROW,
      paidAt: Date.now(),
    });
    return { ok: true, record: row };
  }

  function sellerMarkDelivered(productId) {
    let row = getRecord(productId);
    if (row.phase !== PHASE.IN_ESCROW) return { ok: false, record: row };
    const deliveredAt = Date.now();
    row = saveRecord({
      ...row,
      phase: PHASE.AWAITING_CONFIRM,
      deliveredAt,
      confirmDeadline: deliveredAt + CONFIRM_DEADLINE_MS,
      autoReleased: false,
    });
    return { ok: true, record: row };
  }

  function buyerConfirmRelease(productId) {
    let row = getRecord(productId);
    if (row.phase !== PHASE.AWAITING_CONFIRM) return { ok: false, record: row };
    row = saveRecord({
      ...row,
      phase: PHASE.RELEASED_SELLER,
      autoReleased: false,
    });
    return { ok: true, record: row };
  }

  function buyerRequestReturn(productId) {
    let row = getRecord(productId);
    if (row.phase !== PHASE.AWAITING_CONFIRM) return { ok: false, record: row };
    row = saveRecord({
      ...row,
      phase: PHASE.RETURN_REQUESTED,
      confirmDeadline: null,
    });
    return { ok: true, record: row };
  }

  function buyerMarkReturnShipped(productId) {
    let row = getRecord(productId);
    if (row.phase !== PHASE.RETURN_REQUESTED) return { ok: false, record: row };
    row = saveRecord({
      ...row,
      phase: PHASE.RETURN_IN_TRANSIT,
    });
    return { ok: true, record: row };
  }

  function sellerConfirmReturnReceived(productId) {
    let row = getRecord(productId);
    if (row.phase !== PHASE.RETURN_IN_TRANSIT) return { ok: false, record: row };
    row = saveRecord({
      ...row,
      phase: PHASE.REFUNDED_BUYER,
    });
    return { ok: true, record: row };
  }

  window.TradeDemo = {
    ...(window.TradeDemo || {}),
    escrowStore: {
      PHASE,
      CONFIRM_DEADLINE_MS,
      getRecord,
      buyerStartCheckout,
      buyerCompletePayment,
      sellerMarkDelivered,
      buyerConfirmRelease,
      buyerRequestReturn,
      buyerMarkReturnShipped,
      sellerConfirmReturnReceived,
    },
  };
})();
