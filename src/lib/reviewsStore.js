(() => {
  const STORAGE_KEY = "tradeDemo.reviewsState.v3";

  const LIKERT_MIN = -5;
  const LIKERT_MAX = 5;

  /** @typedef {{ id: string, productId: string, quality: number, communication: number, transparency: number, comment: string, photoDataUrl: string | null, createdAt: string }} Review */

  const MIN_SPIN_WON = 10;
  const MAX_SPIN_WON = 1000;

  function seedReviewsBySeller() {
    const now = Date.now();
    return {
      민서: [
        {
          id: "seed-ms-1",
          productId: "p-1001",
          quality: 5,
          communication: 3,
          transparency: 5,
          comment: "조명 상태 설명과 동일했고 픽업 시간도 잘 맞췄어요.",
          photoDataUrl: null,
          createdAt: new Date(now - 86400000 * 5).toISOString(),
        },
        {
          id: "seed-ms-2",
          productId: "seed-ms-x",
          quality: 3,
          communication: 5,
          transparency: 3,
          comment: "Friendly and quick replies.",
          photoDataUrl: null,
          createdAt: new Date(now - 86400000 * 12).toISOString(),
        },
      ],
      지훈: [
        {
          id: "seed-jh-1",
          productId: "p-1002",
          quality: 3,
          communication: 3,
          transparency: 0,
          comment: "의자 하나 등받이가 살짝 헐거운 부분이 있었지만 미리 말해줘서 괜찮았어요.",
          photoDataUrl: null,
          createdAt: new Date(now - 86400000 * 2).toISOString(),
        },
      ],
      수아: [
        {
          id: "seed-sa-1",
          productId: "p-1003",
          quality: 5,
          communication: 5,
          transparency: 5,
          comment: "설명 그대로였고 작동 영상도 보내줘서 믿고 샀습니다.",
          photoDataUrl: null,
          createdAt: new Date(now - 86400000 * 7).toISOString(),
        },
        {
          id: "seed-sa-2",
          productId: "seed-sa-x",
          quality: 5,
          communication: 3,
          transparency: 5,
          comment: "Very transparent about cosmetic wear.",
          photoDataUrl: null,
          createdAt: new Date(now - 86400000 * 20).toISOString(),
        },
      ],
      하린: [
        {
          id: "seed-hr-1",
          productId: "p-1004",
          quality: 5,
          communication: 5,
          transparency: 5,
          comment: "실물이 더 예뻤어요. 사이즈 안내 정확했습니다.",
          photoDataUrl: null,
          createdAt: new Date(now - 86400000 * 4).toISOString(),
        },
      ],
      도윤: [
        {
          id: "seed-dy-1",
          productId: "p-1005",
          quality: 3,
          communication: 3,
          transparency: 3,
          comment: "책 상태 좋고 거래도 깔끔했습니다.",
          photoDataUrl: null,
          createdAt: new Date(now - 86400000 * 14).toISOString(),
        },
      ],
      서진: [
        {
          id: "seed-sj-1",
          productId: "p-1006",
          quality: 3,
          communication: 5,
          transparency: 3,
          comment: "브레이크 점검했다는 설명과 실물이 일치했어요.",
          photoDataUrl: null,
          createdAt: new Date(now - 86400000 * 9).toISOString(),
        },
      ],
    };
  }

  function defaultState() {
    return {
      reviewsBySeller: seedReviewsBySeller(),
      balanceWon: 0,
      reviewedProductIds: [],
    };
  }

  function readState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      let balanceWon =
        typeof parsed.balanceWon === "number" && Number.isFinite(parsed.balanceWon)
          ? Math.max(0, Math.round(parsed.balanceWon))
          : 0;

      return {
        reviewsBySeller: parsed.reviewsBySeller || {},
        balanceWon,
        reviewedProductIds: Array.isArray(parsed.reviewedProductIds) ? parsed.reviewedProductIds : [],
      };
    } catch {
      return defaultState();
    }
  }

  function writeState(state) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function sellerKeyFromProduct(product) {
    return product?.seller ?? "";
  }

  /** @param {Review[]} reviews */
  function aggregateReviews(reviews) {
    const list = Array.isArray(reviews) ? reviews : [];
    if (!list.length) {
      return null;
    }
    const sums = list.reduce(
      (acc, review) => ({
        quality: acc.quality + review.quality,
        communication: acc.communication + review.communication,
        transparency: acc.transparency + review.transparency,
      }),
      { quality: 0, communication: 0, transparency: 0 },
    );
    const n = list.length;
    const quality = sums.quality / n;
    const communication = sums.communication / n;
    const transparency = sums.transparency / n;
    const overall = (quality + communication + transparency) / 3;
    const sorted = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return {
      count: n,
      overall,
      quality,
      communication,
      transparency,
      reviews: sorted,
    };
  }

  function getSellerAggregate(state, sellerKey) {
    const reviews = state.reviewsBySeller[sellerKey] || [];
    return aggregateReviews(reviews);
  }

  function hasReviewedProduct(state, productId) {
    return state.reviewedProductIds.includes(productId);
  }

  /**
   * @param {ReturnType<typeof readState>} state
   * @param {{ sellerKey: string, productId: string, quality: number, communication: number, transparency: number, comment: string, photoDataUrl: string | null }} payload
   * @param {number} wonAmount
   */
  function submitReview(state, payload, wonAmount) {
    const next = {
      reviewsBySeller: { ...state.reviewsBySeller },
      balanceWon: state.balanceWon,
      reviewedProductIds: [...state.reviewedProductIds],
    };

    if (next.reviewedProductIds.includes(payload.productId)) {
      return { ok: false, reason: "duplicate", state: next, wonEarned: 0 };
    }

    const scores = [payload.quality, payload.communication, payload.transparency];
    if (
      scores.some(
        (value) =>
          Number.isNaN(value) ||
          value < LIKERT_MIN ||
          value > LIKERT_MAX ||
          !Number.isInteger(value),
      )
    ) {
      return { ok: false, reason: "invalid", state: next, wonEarned: 0 };
    }

    const credit = Math.round(Number(wonAmount));
    if (!Number.isFinite(credit) || credit < MIN_SPIN_WON || credit > MAX_SPIN_WON) {
      return { ok: false, reason: "badwon", state: next, wonEarned: 0 };
    }

    const hasPhoto = Boolean(payload.photoDataUrl && String(payload.photoDataUrl).length > 80);

    const review = {
      id: `r-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      productId: payload.productId,
      quality: payload.quality,
      communication: payload.communication,
      transparency: payload.transparency,
      comment: String(payload.comment ?? "").trim(),
      photoDataUrl: hasPhoto ? payload.photoDataUrl : null,
      createdAt: new Date().toISOString(),
    };

    const existing = next.reviewsBySeller[payload.sellerKey] || [];
    next.reviewsBySeller[payload.sellerKey] = [...existing, review];
    next.reviewedProductIds.push(payload.productId);
    next.balanceWon += credit;

    writeState(next);
    return { ok: true, reason: "", state: next, wonEarned: credit, photoCounted: hasPhoto };
  }

  window.TradeDemo = {
    ...(window.TradeDemo || {}),
    reviewsStore: {
      readState,
      writeState,
      sellerKeyFromProduct,
      getSellerAggregate,
      hasReviewedProduct,
      submitReview,
      MIN_SPIN_WON,
      MAX_SPIN_WON,
      LIKERT_MIN,
      LIKERT_MAX,
    },
  };
})();
