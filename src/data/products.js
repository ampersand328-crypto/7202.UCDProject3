(() => {
  const sampleProducts = [
    {
      id: "p-1001",
      title: "책상 조명 스탠드",
      price: 18000,
      category: "생활가전",
      condition: "좋음",
      status: "판매중",
      neighborhood: "신촌동",
      seller: "민서",
      sellerType: "korean",
      imageKey: "lamp",
      description:
        "밝기 조절이 되는 책상 조명입니다. 생활 흠집은 조금 있지만 작동에는 문제가 없습니다.",
      postedAt: "오늘",
      salePlan: {
        availableFrom: "2026-05-20",
        sellBy: "2026-06-05",
        reserveEarly: true,
      },
      productInfo: {
        originCountry: "해외 온라인몰",
        originalPrice: 42000,
        brandModel: "루미홈 LED 데스크 램프 L2",
        purchasePeriod: "2024년 봄",
        source: "판매자 영수증 사진 기준",
      },
      i18n: {
        en: {
          title: "Desk Lamp",
          neighborhood: "Sinchon-dong",
          seller: "Minseo",
          description:
            "A desk lamp with adjustable brightness. It has minor wear but works without any issues.",
          postedAt: "Today",
          productInfo: {
            originCountry: "Overseas online shop",
            brandModel: "Lumihome LED Desk Lamp L2",
            purchasePeriod: "Spring 2024",
            source: "Based on seller receipt photo",
          },
        },
      },
    },
    {
      id: "p-1002",
      title: "원목 식탁 의자 2개",
      price: 45000,
      category: "가구",
      condition: "사용감 있음",
      status: "예약중",
      neighborhood: "연희동",
      seller: "지훈",
      sellerType: "korean",
      imageKey: "chair",
      description:
        "식탁 의자 두 개 묶음입니다. 앉는 부분에 사용감이 있고 직접 가져가실 분이면 좋겠습니다.",
      postedAt: "어제",
      salePlan: {
        availableFrom: "2026-05-18",
        sellBy: "2026-05-25",
        reserveEarly: true,
      },
      productInfo: {
        originCountry: "국내 가구 매장",
        originalPrice: 128000,
        brandModel: "오크라인 다이닝 체어 02",
        purchasePeriod: "2022년 겨울",
        source: "상품 라벨과 판매자 입력 기준",
      },
      i18n: {
        en: {
          title: "Set of 2 Wooden Dining Chairs",
          neighborhood: "Yeonhui-dong",
          seller: "Jihoon",
          description:
            "Two dining chairs sold together. The seats show some wear, and pickup would be preferred.",
          postedAt: "Yesterday",
          productInfo: {
            originCountry: "Local furniture store",
            brandModel: "Oakline Dining Chair 02",
            purchasePeriod: "Winter 2022",
            source: "Based on item label and seller input",
          },
        },
      },
    },
    {
      id: "p-1003",
      title: "필름 카메라 바디",
      price: 72000,
      category: "디지털",
      condition: "좋음",
      status: "판매중",
      neighborhood: "아현동",
      seller: "알렉스",
      sellerType: "foreign",
      imageKey: "camera",
      description:
        "작동 확인했고 렌즈는 포함되지 않습니다. 필름 입문용으로 가볍게 써보기 좋습니다.",
      postedAt: "2일 전",
      salePlan: {
        availableFrom: "2026-05-12",
        sellBy: "2026-05-22",
        reserveEarly: false,
      },
      productInfo: {
        originCountry: "일본 중고 카메라숍",
        originalPrice: 210000,
        brandModel: "클래식 필름 바디 FX-7",
        purchasePeriod: "중고 매입품",
        source: "모델명 검색 결과 예시",
      },
      i18n: {
        en: {
          title: "Film Camera Body",
          neighborhood: "Ahyeon-dong",
          seller: "Alex",
          description:
            "Tested and working. Lens is not included. A simple option for trying film photography.",
          postedAt: "2 days ago",
          productInfo: {
            originCountry: "Secondhand camera shop in Japan",
            brandModel: "Classic Film Body FX-7",
            purchasePeriod: "Purchased secondhand",
            source: "Example model lookup result",
          },
        },
      },
    },
    {
      id: "p-1004",
      title: "봄 가죽 자켓",
      price: 39000,
      category: "의류",
      condition: "새것같음",
      status: "판매중",
      neighborhood: "대흥동",
      seller: "하린",
      sellerType: "korean",
      imageKey: "jacket",
      description:
        "두 번 정도 착용했습니다. 사이즈는 M이고 봄, 가을에 입기 좋은 두께입니다.",
      postedAt: "3일 전",
      salePlan: {
        availableFrom: "2026-05-30",
        sellBy: "2026-06-10",
        reserveEarly: true,
      },
      productInfo: {
        originCountry: "국내 온라인 쇼핑몰",
        originalPrice: 89000,
        brandModel: "모던핏 레더 자켓 M",
        purchasePeriod: "2025년 초",
        source: "구매 내역 화면 기준",
      },
      i18n: {
        en: {
          title: "Spring Leather Jacket",
          neighborhood: "Daeheung-dong",
          seller: "Harin",
          description:
            "Worn about twice. Size M, with a weight that works well for spring and fall.",
          postedAt: "3 days ago",
          productInfo: {
            originCountry: "Local online mall",
            brandModel: "Modern Fit Leather Jacket M",
            purchasePeriod: "Early 2025",
            source: "Based on purchase history screen",
          },
        },
      },
    },
    {
      id: "p-1005",
      title: "디자인 입문서 4권",
      price: 22000,
      category: "도서",
      condition: "좋음",
      status: "거래완료",
      neighborhood: "공덕동",
      seller: "도윤",
      sellerType: "korean",
      imageKey: "books",
      description:
        "수업 자료로 참고하기 좋은 디자인 관련 책 네 권입니다. 밑줄은 거의 없습니다.",
      postedAt: "지난주",
      salePlan: {
        availableFrom: "2026-05-12",
        sellBy: "2026-05-15",
        reserveEarly: false,
      },
      productInfo: {
        originCountry: "해외 도서 주문",
        originalPrice: 76000,
        brandModel: "디자인 입문서 묶음",
        purchasePeriod: "2023년 학기 중",
        source: "도서 정가 합산 예시",
      },
      i18n: {
        en: {
          title: "Four Intro Design Books",
          neighborhood: "Gongdeok-dong",
          seller: "Doyoon",
          description:
            "Four design books that are useful as class references. There is very little underlining.",
          postedAt: "Last week",
          productInfo: {
            originCountry: "Overseas book order",
            brandModel: "Intro Design Book Set",
            purchasePeriod: "During 2023 semester",
            source: "Example combined list price",
          },
        },
      },
    },
    {
      id: "p-1006",
      title: "접이식 미니벨로 자전거",
      price: 95000,
      category: "취미",
      condition: "사용감 있음",
      status: "판매중",
      neighborhood: "합정동",
      seller: "마야",
      sellerType: "foreign",
      imageKey: "bicycle",
      description:
        "접이식이라 보관이 쉽습니다. 브레이크는 최근 점검했고 바구니는 포함되지 않습니다.",
      postedAt: "지난주",
      salePlan: {
        availableFrom: "2026-06-01",
        sellBy: "2026-06-14",
        reserveEarly: true,
      },
      productInfo: {
        originCountry: "해외 직구",
        originalPrice: 280000,
        brandModel: "폴드웨이 미니벨로 20",
        purchasePeriod: "2021년 여름",
        source: "프레임 스티커와 판매자 입력 기준",
      },
      i18n: {
        en: {
          title: "Foldable Mini Velo Bicycle",
          neighborhood: "Hapjeong-dong",
          seller: "Maya",
          description:
            "Easy to store because it folds. The brakes were checked recently, and the basket is not included.",
          postedAt: "Last week",
          productInfo: {
            originCountry: "Direct overseas purchase",
            brandModel: "Foldway Mini Velo 20",
            purchasePeriod: "Summer 2021",
            source: "Based on frame sticker and seller input",
          },
        },
      },
    },
  ];

  const sampleChatMessages = {
    "p-1001": [
      {
        id: "m-1001-1",
        role: "buyer",
        body: "안녕하세요. 오늘 저녁에 신촌역 근처에서 거래 가능할까요?",
        timeKey: "justNow",
        i18n: {
          en: {
            body: "Hi, would you be available to meet near Sinchon Station this evening?",
          },
        },
      },
      {
        id: "m-1001-2",
        role: "seller",
        body: "네, 오후 7시 이후면 가능합니다.",
        timeKey: "justNow",
        i18n: {
          en: {
            body: "Yes, anytime after 7 PM works for me.",
          },
        },
      },
    ],
  };

  const sampleWantedRequests = [
    {
      id: "w-1001",
      item: "전기밥솥 또는 전자레인지",
      neededBy: "2026-05-28",
      stayUntil: "2026-08-20",
      note: "기숙사 근처에서 픽업 가능하면 좋습니다.",
      i18n: {
        en: {
          item: "Rice cooker or microwave",
          note: "Pickup near the dorm would be ideal.",
        },
      },
    },
    {
      id: "w-1002",
      item: "한 학기만 쓸 책상 의자",
      neededBy: "2026-06-03",
      stayUntil: "2026-12-18",
      note: "학기 끝날 때 다시 판매할 예정입니다.",
      i18n: {
        en: {
          item: "Desk chair for one semester",
          note: "Planning to resell it at the end of the semester.",
        },
      },
    },
  ];

  window.TradeDemo = {
    ...(window.TradeDemo || {}),
    sampleProducts,
    sampleChatMessages,
    sampleWantedRequests,
  };
})();
