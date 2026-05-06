(() => {
  const appCopy = {
    ko: {
      name: "동네거래 데모",
      subtitle: "UCD user study baseline",
    },
    en: {
      name: "Neighborhood Market Demo",
      subtitle: "UCD user study baseline",
    },
  };

  // 진행 중 기능을 붙이거나 뺄 때 이 값만 먼저 바꿔보세요.
  const featureFlags = {
    search: true,
    categoryFilter: true,
    favorites: true,
    registration: true,
    inquiryIntent: true,
    reservationStatus: true,
    completionStatus: true,
    demoChat: true,
  };

  const categories = ["생활가전", "가구", "디지털", "의류", "도서", "취미"];
  const conditions = ["새것같음", "좋음", "사용감 있음", "수리 필요"];
  const statuses = ["판매중", "예약중", "거래완료"];
  const languages = [
    { key: "ko", label: "한국어" },
    { key: "en", label: "English" },
  ];
  const roles = [
    { key: "seller" },
    { key: "buyer" },
  ];

  const statusCopy = {
    ko: {
      판매중: {
        buyer: "문의하고 관심 상품으로 저장할 수 있습니다.",
        seller: "구매자 문의를 받을 수 있는 상태입니다.",
      },
      예약중: {
        buyer: "판매자가 다른 구매자와 거래를 예약했습니다.",
        seller: "거래 약속이 잡힌 상태입니다.",
      },
      거래완료: {
        buyer: "이미 거래가 끝난 상품입니다.",
        seller: "거래가 완료된 상태입니다.",
      },
    },
    en: {
      판매중: {
        buyer: "You can contact the seller or save this item.",
        seller: "This item is available and open for buyer inquiries.",
      },
      예약중: {
        buyer: "The seller has reserved this item for another buyer.",
        seller: "A transaction has been reserved.",
      },
      거래완료: {
        buyer: "This item has already been sold.",
        seller: "The transaction is complete.",
      },
    },
  };

  const uiText = {
    ko: {
      all: "전체",
      buyer: "구매자",
      seller: "판매자",
      roleSelect: "역할 선택",
      languageSelect: "언어 선택",
      mainNavigation: "주요 화면",
      catalog: "상품 보기",
      register: "상품 등록",
      productList: "상품 목록",
      itemCount: (count) => `${count}개 상품`,
      search: "검색",
      searchPlaceholder: "상품명, 동네, 설명",
      status: "상태",
      category: "카테고리",
      noProducts: "조건에 맞는 상품이 없습니다.",
      selectProduct: "상품을 선택해 주세요.",
      productDetail: "상품 상세",
      productStatus: "상품 상태",
      transactionStatus: "거래 상태",
      productDescription: "상품 설명",
      saveDescription: "설명 저장",
      favorite: "관심",
      unfavorite: "관심 해제",
      favoriteItem: "관심 상품",
      inquiry: "거래 문의",
      price: "가격",
      condition: "상품 상태",
      neighborhood: "거래 지역",
      defaultNeighborhood: "신촌동",
      postedAt: "등록 시점",
      sellerPrefix: "판매자",
      requiredOnly: "필수 정보만 입력합니다.",
      title: "제목",
      titlePlaceholder: "예: 작은 책상 조명",
      pricePlaceholder: "18000",
      description: "설명",
      descriptionPlaceholder: "상태, 구성품, 거래 희망 방식 등을 짧게 적어주세요.",
      photo: "사진",
      submitRegister: "등록하기",
      backToList: "목록으로",
      recentAction: "최근 동작",
      chatTitle: "데모 채팅",
      chatSubtitle: "역할을 바꿔가며 같은 상품에 메시지를 남길 수 있습니다.",
      chatInputLabel: "메시지",
      chatPlaceholderBuyer: "판매자에게 물어볼 내용을 입력하세요.",
      chatPlaceholderSeller: "구매자에게 남길 답변을 입력하세요.",
      sendMessage: "메시지 남기기",
      noMessages: "아직 남겨진 메시지가 없습니다.",
      chatSent: "채팅 메시지를 남겼습니다.",
      productAdded: "새 상품이 목록에 추가되었습니다.",
      favoriteRemoved: "관심 상품에서 해제했습니다.",
      favoriteAdded: "관심 상품으로 표시했습니다.",
      descriptionSaved: "상품 설명을 저장했습니다.",
      statusChanged: (status) => `상품 상태를 '${status}'으로 바꿨습니다.`,
      inquirySent: (title) => `'${title}' 판매자에게 거래 의사를 표시했습니다.`,
      justNow: "방금",
      me: "나",
    },
    en: {
      all: "All",
      buyer: "Buyer",
      seller: "Seller",
      roleSelect: "Role selection",
      languageSelect: "Language selection",
      mainNavigation: "Main navigation",
      catalog: "Browse Items",
      register: "List Item",
      productList: "Items",
      itemCount: (count) => `${count} item${count === 1 ? "" : "s"}`,
      search: "Search",
      searchPlaceholder: "Title, area, description",
      status: "Status",
      category: "Category",
      noProducts: "No items match these filters.",
      selectProduct: "Select an item.",
      productDetail: "Item Detail",
      productStatus: "Item Status",
      transactionStatus: "Transaction Status",
      productDescription: "Item Description",
      saveDescription: "Save Description",
      favorite: "Save",
      unfavorite: "Unsave",
      favoriteItem: "Saved item",
      inquiry: "Contact Seller",
      price: "Price",
      condition: "Condition",
      neighborhood: "Pickup Area",
      defaultNeighborhood: "Sinchon-dong",
      postedAt: "Posted",
      sellerPrefix: "Seller",
      requiredOnly: "Only essential fields are included.",
      title: "Title",
      titlePlaceholder: "e.g. Small desk lamp",
      pricePlaceholder: "18000",
      description: "Description",
      descriptionPlaceholder: "Briefly note condition, included parts, and preferred handoff.",
      photo: "Photo",
      submitRegister: "Add Item",
      backToList: "Back to List",
      recentAction: "Recent Action",
      chatTitle: "Demo Chat",
      chatSubtitle: "Switch roles and leave messages on the same item.",
      chatInputLabel: "Message",
      chatPlaceholderBuyer: "Type a question for the seller.",
      chatPlaceholderSeller: "Type a reply for the buyer.",
      sendMessage: "Leave Message",
      noMessages: "No messages yet.",
      chatSent: "Chat message added.",
      productAdded: "The new item was added to the list.",
      favoriteRemoved: "Removed from saved items.",
      favoriteAdded: "Saved this item.",
      descriptionSaved: "Item description saved.",
      statusChanged: (status) => `Item status changed to '${status}'.`,
      inquirySent: (title) => `Sent purchase intent to the seller of '${title}'.`,
      justNow: "Just now",
      me: "Me",
    },
  };

  const optionLabels = {
    categories: {
      생활가전: { ko: "생활가전", en: "Home Appliances" },
      가구: { ko: "가구", en: "Furniture" },
      디지털: { ko: "디지털", en: "Digital" },
      의류: { ko: "의류", en: "Clothing" },
      도서: { ko: "도서", en: "Books" },
      취미: { ko: "취미", en: "Hobbies" },
    },
    conditions: {
      새것같음: { ko: "새것같음", en: "Like New" },
      좋음: { ko: "좋음", en: "Good" },
      "사용감 있음": { ko: "사용감 있음", en: "Used" },
      "수리 필요": { ko: "수리 필요", en: "Needs Repair" },
    },
    statuses: {
      판매중: { ko: "판매중", en: "Available" },
      예약중: { ko: "예약중", en: "Reserved" },
      거래완료: { ko: "거래완료", en: "Sold" },
    },
    images: {
      lamp: { ko: "조명", en: "Lamp" },
      chair: { ko: "의자", en: "Chair" },
      camera: { ko: "카메라", en: "Camera" },
      jacket: { ko: "자켓", en: "Jacket" },
      books: { ko: "도서", en: "Books" },
      bicycle: { ko: "자전거", en: "Bicycle" },
    },
  };

  const imageOptions = [
    { key: "lamp", label: "조명", src: "./assets/lamp.svg" },
    { key: "chair", label: "의자", src: "./assets/chair.svg" },
    { key: "camera", label: "카메라", src: "./assets/camera.svg" },
    { key: "jacket", label: "자켓", src: "./assets/jacket.svg" },
    { key: "books", label: "도서", src: "./assets/books.svg" },
    { key: "bicycle", label: "자전거", src: "./assets/bicycle.svg" },
  ];

  const defaultNewProduct = {
    category: "생활가전",
    condition: "좋음",
    neighborhood: "신촌동",
    imageKey: "lamp",
  };

  window.TradeDemo = {
    ...(window.TradeDemo || {}),
    appCopy,
    featureFlags,
    categories,
    conditions,
    statuses,
    languages,
    roles,
    statusCopy,
    uiText,
    optionLabels,
    imageOptions,
    defaultNewProduct,
  };
})();
