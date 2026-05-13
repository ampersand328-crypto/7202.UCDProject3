# 발표자료용 Quote & 프로토타입 기능 비교 추천

이 문서는 발표 슬라이드에 바로 활용할 수 있는 quote 후보와 주요 프로토타입 기능 비교축을 정리한 것이다. 핵심 프레임은 “어느 앱이 더 좋은가”가 아니라, **같은 trust/accessibility 이슈가 두 그룹에서 어떻게 다른 기능으로 번역되었는가**이다.

---

## 1. 발표용 Quote 후보

### 1.1 스터디 목적과 방법론

| 용도           | 원문 quote                                                                                                                        | 출처                                          | 발표에서의 의미                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------ |
| 핵심 이슈 제시     | “everything is trust and assessibility.”                                                                                        | `Transcript_Appendix.md`, Session 01, 02:47 | 참여자들이 공통 이슈를 trust/accessibility로 잡았음을 보여줌 |
| baseline의 역할 | “it has really basic functions of second hand market.”                                                                          | `Transcript_Appendix.md`, Session 01, 04:11 | 프로토타입이 실제 서비스가 아니라 최소 중고거래 흐름임을 설명         |
| 바이브코딩 세팅     | “You guys can easily add the function or remove ... freely use our system to reflect your ideas.”                               | `Transcript_Appendix.md`, Session 01, 04:51 | 참여자 의견을 즉시 기능으로 반영하는 실험 구조                 |
| 방법론의 핵심      | “You guys can reflect your idea onto the prototype, and then you guys can actually experience the prototype after each change.” | `Transcript.md:246-247`                     | 말로만 토론하지 않고, 구현 후 체험하는 방식                  |
| 참여자 반응       | “It helps to explain my idea instead of just talking about it.”                                                                 | `Transcript.md:256`                         | 바이브코딩이 의견 설명을 구체화했다는 근거                    |
| 방법론의 한계      | “For the short time, I think managing a lot of page is hard to track it.”                                                       | `Transcript.md:259`                         | 기능이 많아질수록 변화 추적이 어려워지는 문제                  |

### 1.2 1번 그룹: 거래 안전성과 신뢰 장치

| 용도 | 원문 quote | 출처 | 발표에서의 의미 |
|---|---|---|---|
| 리뷰/보상 방향 | “we wanted to add a point system and a reward system based on reviews.” | `Transcript.md:17-19` | 신뢰를 리뷰와 보상 시스템으로 해결하려는 접근 |
| 사진 리뷰 | “you get more points if you add a picture.” | `Transcript.md:26` | 리뷰의 신뢰도를 높이기 위해 사진을 요구/보상 |
| 번역과 편견 완화 | “if we have auto-translation, maybe that would also reduce bias.” | `Transcript.md:50-51` | 번역을 단순 편의가 아니라 bias 감소 장치로 이해 |
| 국적/언어 은폐 | “They wouldn't know ... whether they're receiving it from a Korean or a foreigner.” | `Transcript.md:52-53` | 언어/국적 정보를 숨겨 편견을 줄이려는 관점 |
| 에스크로 | “there would be a third party, like the app, and it's like escrow.” | `Transcript.md:56` | 시스템이 거래를 보호하는 방식의 신뢰 |
| 결제 보류 | “the buyer would pay, but the money would stay on hold here.” | `Transcript.md:57` | 돈을 직접 주고받지 않게 만드는 보호 장치 |

### 1.3 2번 그룹: 국제 사용자와 거래 전 맥락

| 용도 | 원문 quote | 출처 | 발표에서의 의미 |
|---|---|---|---|
| 제품 배경 정보 | “We add more information for selling the products so they can type where did you buy this product.” | `Transcript.md:70` | 거래 전 판단을 위한 제품 정보 강화 |
| 원래 가격/실제 가치 | “we focus on the product's real cost ... difference between original cost and before and after.” | `Transcript.md:71` | 가격 신뢰를 사전 정보로 해결하려는 접근 |
| 체류 종료/판매 일정 | “people who go back to the country, they need a chance to sell their product to the people who are living here.” | `Transcript.md:74-76` | 단기 체류자의 판매 맥락을 기능화 |
| 판매 희망일 | “they can set the date that they want to sell.” | `Transcript.md:79` | 거래 가능 시점을 명시하는 기능 |
| 필요한 물건 요청 | “before coming to Korea, they can register some items want to buy.” | `Transcript.md:82-83` | 구매자가 도착 전 필요한 물건을 요청하는 흐름 |

### 1.4 교차 체험 후 드러난 차이

| 용도 | 원문 quote | 출처 | 발표에서의 의미 |
|---|---|---|---|
| 두 그룹의 차이 요약 | “We focus on the information about seller and buyer, but I think they focus on the review to make trust.” | `Transcript.md:143-144` | 한쪽은 정보, 한쪽은 리뷰로 신뢰를 구성 |
| 같은 기능, 다른 해석 | “we had the same thought about translation as well. But I think we had different takes on it.” | `Transcript.md:149-150` | 번역 기능조차 두 그룹에서 의미가 다름 |
| 숨기기 접근 | “we wanted to sort of hide the buyer's nationality.” | `Transcript.md:151` | 편견 방지를 위해 정체성 정보를 감춤 |
| 드러내기 접근 | “they focused on separating the international buyers and the Korean buyers.” | `Transcript.md:153` | 거래 판단을 위해 사용자 유형을 구분 |
| 정보가 신뢰를 만듦 | “details to the product ... makes it easy to trust.” | `Transcript.md:155-156` | 제품 정보가 신뢰 형성에 기여한다는 피드백 |
| 정보 노출의 위험 | “I still have reservations on the international Korean thing ... it's still going to have a bias.” | `Transcript.md:158-160` | 사용자 유형 노출이 편견을 만들 수 있다는 우려 |
| 기대치 조정 | “the buyer could have a proper expectation ... or maybe a misunderstanding.” | `Transcript.md:177-180` | 상세 정보가 오해와 기대 차이를 줄임 |
| 결제 보호의 가치 | “the payment system ... enhanced the trust in between the people in Korea and international people.” | `Transcript.md:190-191` | 에스크로가 그룹 간 신뢰를 높인다는 평가 |
| 가장 큰 차이 | “international hiding the fact that the nationality is a major difference.” | `Transcript.md:219` | 교차 체험 후 핵심 충돌 지점으로 인식됨 |
| 편견 회피 | “We hide everything so that there is no bias.” | `Transcript.md:232` | 1번 그룹 접근의 핵심 논리 |
| 관점 차이 | “from the Korean perspective it does work well, but for us it doesn't.” | `Transcript.md:236` | stakeholder 위치에 따라 같은 기능의 의미가 달라짐 |

---

## 2. 발표자료에 추천하는 핵심 비교축

### 비교축 1. 신뢰는 사후 평가인가, 사전 정보인가

| 항목 | 1번 그룹 | 2번 그룹 |
|---|---|---|
| 대표 기능 | 리뷰, 평점, 사진 리뷰, 보상 | 제품 배경 정보, 원래 가격, 구매처, 브랜드/모델 |
| 신뢰의 방식 | 거래 후 경험을 축적해 신뢰 형성 | 거래 전 판단 정보를 제공해 신뢰 형성 |
| 발표 메시지 | “거래 후 검증되는 신뢰” | “거래 전 이해되는 신뢰” |
| 추천 시각화 | 좌측: 리뷰/보상 화면, 우측: 제품 상세 정보 화면 |

발표 포인트:

> 같은 trust 문제를 두고 1번 그룹은 “다른 사용자의 경험”을, 2번 그룹은 “물건과 판매 맥락에 대한 정보”를 신뢰의 근거로 삼았다.

### 비교축 2. 편견을 줄이려면 정보를 숨겨야 하는가, 드러내야 하는가

| 항목 | 1번 그룹 | 2번 그룹 |
|---|---|---|
| 대표 기능 | 자동 번역, 언어/국적 은폐 | 한국인/외국인 판매자 유형, 필터 |
| 문제 정의 | 국적/언어 정보가 bias를 만들 수 있음 | 사용자 유형 정보가 거래 가능성을 판단하게 함 |
| 충돌 지점 | 차별 방지를 위한 은폐 | 맥락 이해를 위한 노출 |
| 추천 quote | “We hide everything so that there is no bias.” | “separating the international buyers and the Korean buyers.” |

발표 포인트:

> 이 비교축이 가장 강하다. 두 그룹 모두 국제 사용자 문제를 다루지만, 한쪽은 정체성 정보를 감추고, 다른 한쪽은 정체성 정보를 보여준다.

### 비교축 3. 거래 안전은 시스템이 보장하는가, 사용자가 조율하는가

| 항목 | 1번 그룹 | 2번 그룹 |
|---|---|---|
| 대표 기능 | 에스크로, 결제 보류, 환불/반품 흐름 | 픽업 가능일, 판매 마감일, 미리 예약 관심 |
| 문제 정의 | 돈을 잃거나 사기당할 수 있음 | 일정이 맞지 않으면 거래가 성사되지 않음 |
| 해결 방식 | 앱이 거래 중간에서 보호 | 사용자가 시간/상황을 미리 조율 |
| 발표 메시지 | “protected transaction” | “coordinated transaction” |

발표 포인트:

> 1번 그룹은 거래 위험을 시스템 통제로 줄이고, 2번 그룹은 거래 실패 가능성을 일정 정보로 줄인다.

### 비교축 4. 접근성은 언어 문제인가, 생활 맥락 문제인가

| 항목 | 1번 그룹 | 2번 그룹 |
|---|---|---|
| 대표 기능 | 채팅 자동 번역 | 체류 기간, 출국 전 판매, 입국 전 필요한 물건 요청 |
| 접근성 정의 | 언어 장벽을 낮추는 것 | 생활 일정과 거래 타이밍을 맞추는 것 |
| 발표 메시지 | “communication accessibility” | “situational accessibility” |
| 추천 quote | “translating the message we receive, translating our message” | “before coming to Korea, they can register some items want to buy.” |

발표 포인트:

> 두 그룹 모두 accessibility를 다루지만, 1번은 커뮤니케이션 접근성, 2번은 체류/생활 맥락 접근성으로 확장했다.

### 비교축 5. 프로토타입은 앱 개선안인가, 관점의 물질화인가

| 항목 | 1번 그룹 | 2번 그룹 |
|---|---|---|
| 결과물 성격 | 거래 보호 시스템에 가까움 | 맥락 정보 실험에 가까움 |
| 공통점 | baseline 위에 참여자 의견을 기능으로 추가 | baseline 위에 참여자 의견을 기능으로 추가 |
| 핵심 의미 | 기능 자체보다 관점이 드러남 | 기능 자체보다 관점이 드러남 |
| 추천 quote | “It helps to explain my idea instead of just talking about it.” | “experience the prototype after each change.” |

발표 포인트:

> 본 스터디의 산출물은 최종 앱 방향이 아니라, stakeholder 관점이 기능으로 바뀐 결과물이다.

---

## 3. 발표 슬라이드 구성 추천

### Slide 1. Research Setup

제목:

> From Discussion to Working Prototype

내용:

- 같은 baseline에서 두 그룹이 trust/accessibility 이슈를 다룸
- 각 그룹은 의견을 기능으로 구현
- 이후 서로의 프로토타입을 교차 체험
- 목적은 앱 평가가 아니라 관점 차이와 충돌 지점의 발현

추천 quote:

> “You guys can reflect your idea onto the prototype, and then you guys can actually experience the prototype after each change.”

### Slide 2. Same Issue, Different Definitions of Trust

제목:

> Trust Became Two Different Prototypes

내용:

| 1번 그룹 | 2번 그룹 |
|---|---|
| 리뷰/보상/에스크로 | 제품 정보/체류 일정/판매자 유형 |
| 거래 후 검증 | 거래 전 판단 |
| 시스템 보호 | 맥락 제공 |

추천 quote:

> “We focus on the information about seller and buyer, but I think they focus on the review to make trust.”

### Slide 3. Strongest Conflict: Hide Identity vs Reveal Context

제목:

> Should the App Hide or Reveal International Identity?

내용:

| Hide | Reveal |
|---|---|
| bias를 줄이기 위해 국적/언어 정보를 감춤 | 거래 판단을 위해 한국인/외국인 판매자 유형을 보여줌 |
| 자동 번역 | 판매자 유형 필터 |
| “no bias” | “more information” |

추천 quote:

> “We hide everything so that there is no bias.”

보조 quote:

> “they focused on separating the international buyers and the Korean buyers.”

### Slide 4. Feature Comparison Matrix

제목:

> What Each Group Materialized

| 비교축 | 1번 그룹 | 2번 그룹 |
|---|---|---|
| Trust | 리뷰, 평점, 사진 리뷰 | 제품 상세, 원래 가격, 프로필 |
| Safety | 에스크로, 결제 보류 | 일정 조율, 픽업 가능일 |
| Accessibility | 자동 번역, 언어 은폐 | 체류 기간, 필요한 물건 요청 |
| Identity | 숨김 | 구분/필터 |
| Motivation | 리뷰 보상, 지갑 | 입국 전/출국 전 거래 필요 |

### Slide 5. What Vibe Coding Enabled

제목:

> Vibe Coding as a Study Medium

내용:

- 아이디어가 즉시 화면 요소로 전환됨
- 참여자가 자기 의견을 기능으로 확인함
- 교차 체험을 통해 차이와 충돌을 더 쉽게 인식함
- 다만 짧은 시간에 여러 기능/페이지를 다루면 추적이 어려움

추천 quote:

> “It helps to explain my idea instead of just talking about it.”

한계 quote:

> “For the short time, I think managing a lot of page is hard to track it.”

### Slide 6. Methodological Takeaway

제목:

> Not Usability Testing, But Perspective Elicitation

내용:

- 기존 user study: 완성된 인터페이스의 사용성 평가
- 본 스터디: stakeholder 의견을 기능으로 구현하고 교차 체험
- 산출물: 앱 개선안보다 관점 차이, 충돌 지점, 문제 정의의 차이

마무리 문장:

> The prototype was not the answer. It was the medium through which different stakeholder perspectives became visible.

---

## 4. 발표에서 특히 강조하면 좋은 기능 비교

우선순위는 다음 순서를 추천한다.

1. **자동 번역 + 국적 은폐 vs 판매자 유형 필터**
   - 가장 명확한 충돌 지점이다.
   - “편견을 줄이려면 숨겨야 하는가, 판단을 돕기 위해 보여줘야 하는가”라는 발표용 질문이 선명하다.

2. **리뷰/보상/사진 리뷰 vs 제품 배경 정보/원래 가격**
   - 두 그룹의 trust 정의 차이가 잘 보인다.
   - 사후 평판과 사전 정보라는 대비가 깔끔하다.

3. **에스크로 결제 vs 픽업 가능일/판매 마감일**
   - 거래 문제를 “돈의 안전”으로 보는지 “시간 조율”로 보는지 비교할 수 있다.

4. **채팅 번역 vs 필요한 물건 요청**
   - accessibility가 언어 접근성에서 생활 맥락 접근성으로 확장되는 차이를 보여준다.

5. **리뷰 보상 룰렛 vs 입국 전 물건 요청**
   - 하나는 참여 유도 장치, 다른 하나는 상황 기반 수요 생성 장치다.
   - 기능의 재미보다 stakeholder 문제 정의 차이에 초점을 맞추면 좋다.

---

## 5. 발표용 한 문장 요약

> 두 그룹은 같은 trust/accessibility 이슈에서 출발했지만, 한 그룹은 신뢰를 리뷰와 결제 보호로, 다른 그룹은 신뢰를 거래 전 맥락 정보와 체류 일정으로 구현했다.

> 본 스터디의 핵심은 어떤 기능이 더 나은지 평가하는 것이 아니라, 서로 다른 stakeholder 관점이 실제 기능으로 구현될 때 어떤 차이와 충돌이 드러나는지 관찰하는 것이다.

> 바이브코딩은 아이디어를 빠르게 앱 기능으로 바꾸어, 참여자들이 서로의 문제 정의를 말이 아니라 체험으로 비교하게 만든다.
