# 쑨의 리빙픽 — 정적 사이트

리뷰 수천 건 훑어서 고른 리빙·가전 할인만 모아 보여주는 독립 정적 HTML/CSS/JS 페이지입니다.
빌드 도구 없이 `site/` 폴더를 그대로 올리면 됩니다.

## 구조

```
site/
├── index.html              # 페이지 본체 (상품 카드 6개 + 필터·정렬 + 상세 모달 + 푸터 고지)
├── assets/
│   ├── style.css           # 디자인 (모바일 1열 → 620px↑ 2열 → 1080px↑ 3열, 모달 포함)
│   ├── app.js              # 카테고리 필터 · 정렬(추천순/할인율순) · 상세 모달
│   ├── fonts/PretendardVariable.woff2
│   ├── humidifier.jpg      # 듀플렉스 가습기 (downloads/post-images/img1.jpg)
│   ├── dryer.jpg           # JMW 드라이기 (downloads/post3-images/img3.jpg)
│   ├── heating-mat.jpg     # 한일의료기 탄소매트 (downloads/post2-images/img1.jpg)
│   ├── vacuum.jpg          # 비브르 무선 청소기 V50 (downloads/post4-images/img1.jpg)
│   ├── airfryer.jpg        # STENA 에어프라이어 (downloads/post5-images/img1.jpg)
│   └── diffuser.jpg        # 헤트라스 디퓨저 (downloads/post6-images/img1.jpg)
└── README.md
```

## 상품 추가·수정하는 법

`index.html`의 `<article class="card" ...>` 하나가 상품 카드 하나입니다.

- `data-id`: 상품 식별용 값
- `data-category`: `season`(계절가전) / `clean`(생활·청소가전) / `kitchen`(주방가전) / `beauty`(뷰티가전) / `living`(생활용품)
- `data-discount`: 할인율 숫자 (할인율순 정렬에 사용)
- `data-score`: 추천순 점수 = `평점 × ln(리뷰 수)` (리뷰가 많을수록 가중치, 평점이 낮으면 밀림)
- 배지(`.badge`), 가격(`.price`, `.original`, `.discount`), 쿠폰 문구(`.coupon`),
  한 줄 추천(`.point`), 링크 두 개(`.btn-detail` = 상세 모달, `.btn-buy` = naver.me 제휴 링크)
- 카드 안의 `<template class="card-detail">`에 상세 모달에 들어갈 내용을 넣습니다:
  `ul.detail-points`(핵심 장점 3가지) · `p.detail-honest`(솔직 체크) · `p.detail-ship`(배송 안내).
  모달의 가격·쿠폰·제품명·이미지·제휴 링크는 카드의 DOM에서 자동으로 가져옵니다.
- 사진은 `assets/`에 1:1 정사각형(1200×1200 권장)으로 넣고 `src`만 바꾸면 됩니다.
- 필터 버튼에 새 카테고리를 추가하려면 `.chip` 버튼 하나를 추가하고 `data-filter`를 맞춰 주세요.
- 결과 개수(예: "6개 상품")는 JS가 자동으로 다시 셉니다.

## 지금 들어 있는 값 (2026-12-18 확인 기준)

| 상품 | 카테고리 | 정가 → 할인가 | 할인율 | 쿠폰 | 리뷰·평점 |
|---|---|---|---|---|---|
| 헤트라스 프리미엄 대용량 디퓨저 500ml×3 선물세트 | 생활용품 | 52,500 → 25,800원 | 50% | — (배송비 3,000원, 6만 원 이상 무료) | 84,242 · 4.79 |
| 듀플렉스 무드등 초음파 통세척 가습기 3.5L DP-G50UH | 계절가전 | 36,900 → 23,800원 | 35% | — | 23,117 · 4.81 |
| JMW M5001A PLUS PRO 헤어 드라이기 | 뷰티가전 | 130,000 → 85,000원 | 34% | 알림받기 쿠폰 시 66,000원 · 12/25까지 | 17,044 · 4.88 |
| STENA 올스텐 오븐에어프라이어 대용량 22L | 주방가전 | 398,000 → 298,000원 | 25% | — | 6,349 · 4.83 |
| 한일의료기 탄소매트 바람개비 싱글 | 계절가전 | 190,000 → 109,000원 | 42% | — | 5,296 · 4.82 |
| 비브르 무선 청소기 V50 | 생활·청소가전 | 299,000 → 168,000원 | 43% | — | 2,977 · 4.85 |

추천순 점수(평점 × ln 리뷰 수): 디퓨저 54.33 → 가습기 48.33 → 드라이기 47.55 → 에어프라이어 42.29 → 탄소매트 41.33 → 청소기 38.79.

가격·쿠폰은 확인 시점 값입니다. 쿠폰 기한이 지나면 `index.html`의 해당 문구와
푸터의 기준일("가격·쿠폰은 2026년 12월 18일 기준 확인값이에요")을 함께 고쳐 주세요.

## 올리는 법

`site/` 폴더를 통째로 올리면 됩니다. (HTML 엔트리는 `index.html`)
현재 GitHub Pages `https://business1968k.github.io/soon-living-pick/`에 배포되어 있습니다.

로컬 미리보기: `site/`에서 `python3 -m http.server 8000` 실행 후 http://localhost:8000 접속.
(파일을 더블클릭해 `file://`로 열면 브라우저가 웹폰트를 막아 시스템 폰트로 보입니다. 동작은 똑같습니다.)
