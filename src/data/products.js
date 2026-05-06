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
      imageKey: "lamp",
      description:
        "밝기 조절이 되는 책상 조명입니다. 생활 흠집은 조금 있지만 작동에는 문제가 없습니다.",
      postedAt: "오늘",
      i18n: {
        en: {
          title: "Desk Lamp",
          neighborhood: "Sinchon-dong",
          seller: "Minseo",
          description:
            "A desk lamp with adjustable brightness. It has minor wear but works without any issues.",
          postedAt: "Today",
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
      imageKey: "chair",
      description:
        "식탁 의자 두 개 묶음입니다. 앉는 부분에 사용감이 있고 직접 가져가실 분이면 좋겠습니다.",
      postedAt: "어제",
      i18n: {
        en: {
          title: "Set of 2 Wooden Dining Chairs",
          neighborhood: "Yeonhui-dong",
          seller: "Jihoon",
          description:
            "Two dining chairs sold together. The seats show some wear, and pickup would be preferred.",
          postedAt: "Yesterday",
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
      seller: "수아",
      imageKey: "camera",
      description:
        "작동 확인했고 렌즈는 포함되지 않습니다. 필름 입문용으로 가볍게 써보기 좋습니다.",
      postedAt: "2일 전",
      i18n: {
        en: {
          title: "Film Camera Body",
          neighborhood: "Ahyeon-dong",
          seller: "Sua",
          description:
            "Tested and working. Lens is not included. A simple option for trying film photography.",
          postedAt: "2 days ago",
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
      imageKey: "jacket",
      description:
        "두 번 정도 착용했습니다. 사이즈는 M이고 봄, 가을에 입기 좋은 두께입니다.",
      postedAt: "3일 전",
      i18n: {
        en: {
          title: "Spring Leather Jacket",
          neighborhood: "Daeheung-dong",
          seller: "Harin",
          description:
            "Worn about twice. Size M, with a weight that works well for spring and fall.",
          postedAt: "3 days ago",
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
      imageKey: "books",
      description:
        "수업 자료로 참고하기 좋은 디자인 관련 책 네 권입니다. 밑줄은 거의 없습니다.",
      postedAt: "지난주",
      i18n: {
        en: {
          title: "Four Intro Design Books",
          neighborhood: "Gongdeok-dong",
          seller: "Doyoon",
          description:
            "Four design books that are useful as class references. There is very little underlining.",
          postedAt: "Last week",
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
      seller: "서진",
      imageKey: "bicycle",
      description:
        "접이식이라 보관이 쉽습니다. 브레이크는 최근 점검했고 바구니는 포함되지 않습니다.",
      postedAt: "지난주",
      i18n: {
        en: {
          title: "Foldable Mini Velo Bicycle",
          neighborhood: "Hapjeong-dong",
          seller: "Seojin",
          description:
            "Easy to store because it folds. The brakes were checked recently, and the basket is not included.",
          postedAt: "Last week",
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

  window.TradeDemo = {
    ...(window.TradeDemo || {}),
    sampleProducts,
    sampleChatMessages,
  };
})();
