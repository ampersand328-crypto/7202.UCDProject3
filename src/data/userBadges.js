(() => {
  /** Canonical seller key = Korean `product.seller` field */

  const sellerBadgesByKey = {
    민서: ["genuine_seller", "speedy_seller"],
    지훈: ["active_seller", "careful_seller"],
    수아: ["genuine_seller", "eco_seller"],
    하린: ["speedy_seller", "pickup_pro"],
    도윤: ["careful_seller", "eco_seller"],
    서진: ["active_seller", "speedy_seller"],
    나: ["rising_seller", "eco_seller"],
  };

  /** Demo persona when browsing as Buyer */
  const buyerDemoBadgeIds = ["frequent_buyer", "secondhand_fan", "pickup_pro", "bundle_buyer"];

  /** @param {string} sellerKey */
  function getSellerBadges(sellerKey) {
    const row = sellerBadgesByKey[sellerKey];
    return Array.isArray(row) ? row : [];
  }

  window.TradeDemo = {
    ...(window.TradeDemo || {}),
    getSellerBadges,
    buyerDemoBadgeIds,
  };
})();
