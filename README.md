# 쑨의 리빙픽 — 정적 사이트 (블로그형)

리뷰 수천 건 훑어서 고른 리빙·가전 할인을 소개하는 독립 정적 HTML/CSS/JS 사이트입니다.
메인은 상품 카드 목록(필터·정렬), 각 카드는 **개별 블로그 글 페이지**로 이어집니다.
빌드 도구 없이 `site/` 폴더를 그대로 올리면 됩니다.

## 구조

```
site/
├── index.html              # 메인 (상품 카드 73개 + 카테고리 필터·정렬 + 푸터 고지)
├── posts/                  # 개별 블로그 글 페이지 73편
│   ├── hetras-diffuser.html      # 헤트라스 프리미엄 대용량 디퓨저 500ml×3
│   ├── duplex-humidifier.html    # 듀플렉스 무드등 초음파 통세척 가습기 3.5L
│   ├── jmw-dryer.html            # JMW M5001A PLUS PRO 헤어 드라이기
│   ├── stena-airfryer.html       # STENA 올스텐 오븐에어프라이어 22L
│   ├── hanil-heating-mat.html    # 한일의료기 탄소매트 바람개비 싱글
│   ├── vivre-vacuum.html         # 비브르 무선 청소기 V50
│   ├── cuckoo-ecowell-cube.html  # 쿠쿠 건조분쇄형 에코웨일 큐브 2L 음식물처리기
│   ├── cuckoo-gourmet-cube.html  # 쿠쿠 미식 컬렉션 고메큐브 미니 김치냉장고 41L
│   ├── minix-mini-dryer.html     # 미닉스 미니건조기 3.5kg PRO+
│   ├── kklizen-steam-iron.html   # 끌리젠 핸디형 스팀다리미
│   ├── haan-bedding-cleaner.html # 한경희 UV 침구청소기 HEVS-D100
│   ├── shokz-openrun-pro-2.html  # 샥즈 오픈런 프로 2 (링크프라이스)
│   ├── desker-computer-desk-2.html # 데스커 컴퓨터 책상 2.0 1400x700mm, 화이트
│   ├── samsung-cube-air-purifier.html # 삼성 큐브 무풍 공기청정기 30평형 화이트 (링크프라이스)
│   ├── puresome-shower-filter.html # 바디럽 퓨어썸 컬러 필터 샤워기 아쿠아민트
│   └── thinkpad-e14-gen7.html    # 레노버 ThinkPad E14 Gen 7 (AMD) (링크프라이스)
│   ├── tefal-magichands-pan-set.html # 테팔 매직핸즈 인덕션 스텐 프라이팬 3종 세트
│   ├── marshall-acton-iii.html   # 마샬 액튼 III 블루투스 홈 스피커 (링크프라이스)
│   ├── bazaar-wintervillage-blanket.html # 바자르 윈터빌리지 먼지없는 극세사 양면 차렵이불 SS
│   ├── lgpral-thermashot-ultimate.html # LG 프라엘 써마샷 얼티밋 197g
│   ├── ipad-air-5-refurb.html    # 아이패드 에어 5세대 M1 리퍼 (링크프라이스)
│   ├── desker-deep-bookshelf.html # 데스커 600폭 깊은 수납형 목제책장 상하부도어형 6단, 화이트
│   ├── lg-codezero-a5.html       # LG 코드제로 25년형 A5 카밍베이지 무선청소기 (링크프라이스)
│   ├── tefal-thermo-protect-kettle.html # 테팔 써모 프로텍트 1.5L 전기포트 스노우 화이트
│   ├── samsung-ai-dryer-21kg.html # 삼성 DV21DG8600BV AI 건조기 21kg 블랙캐비어
│   ├── zojirushi-humidifier.html # 조지루시 가열식 살균 가습기 3.1L (링크프라이스)
│   ├── cuckoo-ih-pressure-cooker.html # 쿠쿠 6인용 IH전기압력밥솥 CRP-DHPNL0615FGG (링크프라이스)
│   ├── catchwell-cx-pro-magic-tower-n.html # 캐치웰 무선 청소기 자동먼지비움 CX PRO 매직타워 N
│   ├── shinil-square-surround-heater.html # 신일 스퀘어 서라운드 하이라이트 전기히터
│   ├── dreame-l40s-pro-ultra.html # 드리미 L40s Pro Ultra 로봇청소기 (링크프라이스)
│   ├── duplex-dehumidifier-d11.html # 듀플렉스 저소음 공기정화 제습기 11L D11
│   ├── cuckoo-bidet-cbt-g1032mw.html # 쿠쿠 인스퓨어 EASY 필터 비데 CBT-G1032MW (링크프라이스)
│   └── desoom-carbon-mat.html   # 뜨숨 1인용 전기매트 싱글 차콜 (EMF 탄소매트)
│   ├── haimchef-htd3500-dish-dryer.html # 하임셰프 70L 8인용 UV+열풍 식기건조기 HTD-3500
│   ├── brune-b125-humidifier.html # 브루네 B125 자연기화식 가습기 11L (링크프라이스)
│   └── hurom-h410.html           # 휴롬 착즙기 H410 6색
│   └── kitchenart-juliet-pot-set.html # 키친아트 줄리엣 세라믹 냄비 3종세트 (링크프라이스)
│   └── voar-able-dual-oven-23l.html # 보아르 에이블 듀얼 오븐 에어프라이어 23L 스텐
│   └── locknlock-ceramic-rice-bowl-4p.html # 락앤락 바로한끼 도자기 밥용기 250ml 4P
│   └── mothersleep-3fold-mattress.html # 마더슬립 3단 접이식 매트리스 퀸+경추베개 2개 (링크프라이스)
│   └── juicer-cleaning-hurom-h410-vs-h400.html # [정보·비교] 착즙기 세척·찌꺼기 줄이는 법, 휴롬 H410 vs H400
│   └── cuckoo-20l-microwave-cmw-a201dw.html # 쿠쿠 본사직영 20L 전자레인지 CMW-A201DW (링크프라이스)
│   └── sixbee-dualcare-toothbrush.html # 식스비 듀얼케어 음파전동칫솔
│   └── cuckoo-powerclone-slim-cvc-g820nwm.html # 쿠쿠 파워클론 Slim 무선청소기 CVC-G820NWM 노블화이트
│   └── daesang-wellife-lutein-zeaxanthin.html # 대상웰라이프 루테인 지아잔틴 3박스 (링크프라이스)
│   └── humidifier-3types-comparison.html # [정보·비교] 가습기 3종 비교, 전기요금과 세척 뭐가 다를까
│   └── alcon-dailies-total-one.html # 알콘 데일리스 토탈 원 1팩 30개 (링크프라이스 · 렌즈뱅크)
│   └── philips-1200-latteclassic-ep1220.html # 필립스 1200시리즈 전자동 커피머신 라떼클래식 EP1220/19
│   └── minix-mini-dishwasher-pro.html # 미닉스 무설치 식기세척기 PRO (MNDW-110G)
│   └── bissell-slim-steam-mop.html # 비쎌 슬림 스팀청소기 BA-BS2233S (링크프라이스)
│   └── heater-vs-carbon-mat.html # [정보·비교] 전기히터 vs 탄소매트, 전기요금과 안전 뭐가 다를까
│   └── ecosense-hitlock-container-14.html # 에코센스 히트락 올트라이탄 밀폐용기 14개 세트 (링크프라이스)
│   └── homenme-4tier-drying-rack.html # 홈앤미 튼튼한 대형 접이식 4단 빨래건조대+건조망
│   └── thepleo-cozy-knit-fleece-bedding-set.html # 더플레오 코지 니트극세사 베딩세트 SK (링크프라이스)
│   └── lg-diode-3burner-induction-bei3qrble.html # LG전자 디오스 3구 인덕션 빌트인 BEI3QRBLE (링크프라이스)
│   └── bean-to-cup-vs-capsule-coffee.html # [정보·비교] 전자동 vs 캡슐 커피머신, 한 잔 값 뭐가 다를까
│   └── calicotton-santa-barbara-towel-10.html # 캘리코튼 산타바버라 호텔 수건 40수 수피마 10장 세트
│   └── lg-styler-sc5msr41s.html # LG전자 26년형 5벌 스타일러 SC5MSR41S (링크프라이스 · 롯데하이마트)
│   └── fromb-bathroom-heater-ff254h.html # 프롬비 따뜻샤워 고효율 PTC 욕실온풍기 FF254H (링크프라이스 · G마켓)
│   └── n150-vs-n100-minipc.html # [PC·IT·AI] 인텔 N150 vs N100 미니PC, 지금 사면 뭐가 다를까 (링크프라이스 · G마켓)
│   └── komodo-living-box-s28l.html # 코모도 리빙박스 수납 정리함 S 28L (이안리빙)
│   └── viewhouse-thermal-curtain.html # 뷰하우스 방한 암막커튼 (링크프라이스 · 11번가)
│   └── samsung-drum-washer-wf21t6000kw.html # 삼성 그랑데 드럼세탁기 WF21T6000KW 21kg (링크프라이스 · 롯데하이마트)
│   └── make-vs-zapier-vs-n8n.html # [PC·IT·AI] Make vs Zapier vs n8n, 1인 사업자 자동화 어디부터 시작할까 (정보·비교 · 제휴 링크 없음)
│   └── ai-pc-40-tops-memory-bandwidth.html # [PC·IT·AI] AI PC 40 TOPS 의미, 로컬 LLM 병목은 램 대역폭 (정보·비교 · 제휴 링크 없음)
│   └── cuckoo-inspure-heritage-air-purifier.html # 쿠쿠 인스퓨어 헤리티지 28평형 공기청정기 AC-28AHNL20FNW (계절가전)
│   └── lg-general-fridge-b502w33.html # LG 일반냉장고 B502W33 507L 화이트 (주방가전 · 링크프라이스 · 이마트몰)
│   └── heated-humidifier-citric-acid.html # [정보·비교] 가열식 가습기 구연산 세척법, 락스랑 섞지 마세요 (계절가전 · 정보·비교형 9편째)
│   └── magicpure-sink-water-purifier.html # 매직퓨어 싱크대 정수기, 필터 3개 포함 99,000원 (주방가전 · 링크프라이스 · 롯데홈쇼핑)
├── assets/
│   ├── style.css           # 메인 + 글 페이지 디자인 (모바일 우선 반응형)
│   ├── app.js              # 메인 카테고리 필터 · 정렬(추천순/할인율순)
│   ├── fonts/PretendardVariable.woff2
│   ├── humidifier.jpg      # 카드 썸네일 (downloads/post-images/img1.jpg)
│   ├── dryer.jpg           # (downloads/post3-images/img3.jpg)
│   ├── heating-mat.jpg     # (downloads/post2-images/img1.jpg)
│   ├── vacuum.jpg          # (downloads/post4-images/img1.jpg)
│   ├── airfryer.jpg        # (downloads/post5-images/img1.jpg)
│   ├── diffuser.jpg        # (downloads/post6-images/img1.jpg)
│   ├── cuckoo-ecowell-cube.jpg # (downloads/post7-images/main.png 크롭)
│   ├── cuckoo-gourmet-cube.jpg # (downloads/post8-images/g1.jpg)
│   ├── minix-mini-dryer.jpg # (downloads/post9-images/g01.jpg)
│   ├── kklizen-steam-iron.jpg # (downloads/post10-images/g01.jpg)
│   ├── haan-bedding-cleaner.jpg # (downloads/post11-images/g01.png → 1200×1200)
│   ├── shokz-openrun-pro-2.jpg # (downloads/post12-images/OPENRUN_PRO_2_BK → 1200×1200)
│   ├── desker-computer-desk-2.jpg # (downloads/post13/raw/g1.jpg → 1200×1200)
│   ├── samsung-cube-air-purifier.jpg # (downloads/post14/raw 썸네일 → 1200×1200)
│   ├── puresome-shower-filter.jpg # (downloads/post15/gallery/g1.img → 1200×1200)
│   ├── thinkpad-e14-gen7.jpg # (downloads/post16/raw/hero.img → 1200×1200)
│   ├── tefal-magichands-pan-set.jpg # (downloads/post17/img1.jpg → 1200×1200)
│   ├── marshall-acton-iii.jpg # (downloads/post18/marshall/g1.jpg → 1200×1200)
│   ├── bazaar-wintervillage-blanket.jpg # (work/post19/gallery/g02 → 1200×1200)
│   ├── lgpral-thermashot-ultimate.jpg # (work/post20/gallery 세트컷 → 1200×1200)
│   ├── ipad-air-5-refurb.jpg # (리퍼연구소 상품 배너 → 1200×1200)
│   ├── desker-deep-bookshelf.jpg # (데스커 대표 이미지 → 1200×1200)
│   ├── lg-codezero-a5.jpg # (LG전자 상품 이미지 → 1200×1200)
│   ├── tefal-thermo-protect-kettle.jpg # (테팔 상품 이미지 → 1200×1200)
│   ├── samsung-ai-dryer-21kg.jpg # (삼성 회산디지털 상품 이미지 → 1200×1200)
│   ├── zojirushi-humidifier.jpg # (현대Hmall 상세 이미지 → 1200×1200)
│   ├── cuckoo-ih-pressure-cooker.jpg # (SSG·쿠쿠 상세 이미지 → 1200×1200)
│   ├── catchwell-cx-pro-magic-tower-n.jpg # (캐치웰 브랜드스토어 대표 이미지 → 1200×1200)
│   ├── shinil-square-surround-heater.jpg # (일렉프라자 대표 이미지 → 1200×1200)
│   ├── dreame-l40s-pro-ultra.jpg # (G마켓 대표 이미지 → 1200×1200)
│   ├── duplex-dehumidifier-d11.jpg # (듀플렉스 브랜드스토어 대표 이미지 → 1200×1200)
│   ├── cuckoo-bidet-cbt-g1032mw.jpg # (롯데ON 상품 이미지 → 1200×1200)
│   ├── desoom-carbon-mat.jpg # (뜨숨 공식 갤러리 g01 → 1200×1200)
│   ├── haimchef-htd3500-dish-dryer.jpg # (린나이 공식스토어 갤러리 g3 → 1200×1200)
│   ├── brune-b125-humidifier.jpg # (롯데홈쇼핑 상품 이미지 → 1200×1200)
│   ├── hurom-h410.jpg      # (휴롬 공식몰 갤러리 g01 → 1200×1200)
│   ├── kitchenart-juliet-pot-set.jpg # (NS홈쇼핑 상품 이미지 → 1200×1200)
│   ├── voar-able-dual-oven-23l.jpg # (보아르 공식 갤러리 g01 → 1200×1200)
│   ├── locknlock-ceramic-rice-bowl-4p.jpg # (락앤락 공식 갤러리 g01 → 1200×1200)
│   ├── mothersleep-3fold-mattress.jpg # (공영홈쇼핑 상품 갤러리 g01 → 1200×1200)
│   ├── juicer-cleaning-hurom-h410-vs-h400.jpg # (H410 img4 + H400 g1 좌우 합성 → 1200×1200)
│   ├── cuckoo-20l-microwave-cmw-a201dw.jpg # (상세페이지 히어로 컷 → 1200×1200)
│   ├── sixbee-dualcare-toothbrush.jpg # (식스비 공식 갤러리 g1 → 1200×1200)
│   ├── cuckoo-powerclone-slim-cvc-g820nwm.jpg # (쿠쿠전자 공식 갤러리 g1 → 1200×1200)
│   ├── daesang-wellife-lutein-zeaxanthin.jpg # (대상웰라이프 갤러리 g3 → 1200×1200)
│   ├── humidifier-3types-comparison.jpg # (듀플렉스 img1 + 조지루시 img1 + 브루네 img2 합성 → 1200×1200)
│   ├── alcon-dailies-total-one.jpg # (렌즈뱅크 상품 상자 img1 → 1200×1200)
│   ├── philips-1200-latteclassic-ep1220.jpg # (필립스 공식 갤러리 g1 → 1200×1200)
│   ├── minix-mini-dishwasher-pro.jpg # (미닉스 공식 갤러리 g1 → 1200×1200)
│   ├── bissell-slim-steam-mop.jpg # (롯데ON 대표 이미지 1000×1000 → 1200×1200)
│   ├── heater-vs-carbon-mat.jpg # (신일 img1 + 뜨숨 img1 좌우 2분할 합성 → 1200×1200)
│   ├── ecosense-hitlock-container-14.jpg # (신세계라이브쇼핑 대표 이미지 → 1200×1200)
│   ├── wireless-vs-robot-vacuum.jpg # (쿠쿠 img4 + 캐치웰 img1·드리미 img1 3분할 합성 → 1200×1200)
│   ├── homenme-4tier-drying-rack.jpg # (홈앤미 브랜드스토어 대표 이미지 → 1200×1200)
│   ├── thepleo-cozy-knit-fleece-bedding-set.jpg # (신세계라이브쇼핑 갤러리 img1 → 1200×1200)
│   ├── lg-diode-3burner-induction-bei3qrble.jpg # (LG전자 공식 갤러리 L01 → 1200×1200)
│   ├── bean-to-cup-vs-capsule-coffee.jpg # (필립스 img1 + 버츄오 팝 img4 좌우 2분할 합성 → 1200×1200)
│   ├── calicotton-santa-barbara-towel-10.jpg # (캘리코튼 공식 갤러리 g1 → 1200×1200)
│   ├── lg-styler-sc5msr41s.jpg # (LG전자 공식 갤러리 interior01 → 1200×1200)
│   ├── fromb-bathroom-heater-ff254h.jpg # (G마켓 대표 이미지 still/1200 → 1200×1200)
│   ├── n150-vs-n100-minipc.jpg # (G마켓 still/1200 = img1 → 1200×1200)
│   ├── komodo-living-box-s28l.jpg # (29CM 공식 갤러리 정면 오픈 컷 → 1200×1200)
│   ├── viewhouse-thermal-curtain.jpg # (뷰하우스 공식 상세 갤러리 거실 컷 크롭 → 1200×1200)
│   ├── samsung-drum-washer-wf21t6000kw.jpg # (하이마트 상품 이미지 + 다나와 갤러리 → 1200×1200)
│   ├── make-vs-zapier-vs-n8n.jpg # (직접 제작 전용 썸네일 · 상단 배지 자리 비움 → 1200×1200)
│   ├── ai-pc-40-tops-memory-bandwidth.jpg # (직접 제작 전용 썸네일 · 상단 배지 자리 비움 → 1200×1200)
│   ├── cuckoo-inspure-heritage-air-purifier.jpg # (쿠쿠 공식몰 대표 이미지 → 1200×1200)
│   ├── lg-general-fridge-b502w33.jpg # (이마트몰 LG전자 직영 갤러리 i2 → 1200×1200)
│   ├── heated-humidifier-citric-acid.jpg # (조지루시 img1 + 듀플렉스 img5 좌우 2분할 → 1200×1200)
│   ├── magicpure-sink-water-purifier.jpg # (롯데홈쇼핑 상세 37 싱크대 설치 컷 크롭 → 1200×1200)
│   └── posts/{slug}/       # 글 페이지용 사진 (1200×1200, img1.jpg~)
├── robots.txt              # 크롤링 허용 + sitemap 위치
├── sitemap.xml             # 메인 + 글 73편 URL
└── README.md
```

## 글 페이지 구성

각 `posts/{slug}.html`은 같은 순서를 따릅니다.

1. 상단 내비게이션 `← 쑨의 리빙픽 전체 보기`
2. 카테고리 태그 · 제목 · 평점·리뷰·배송 요약
3. 30px급 공감 훅 2줄
4. **상단 구매 포인트 + CTA** (`aside.top-offer`): 핵심 카피 한 줄 + 작은 가격·혜택 줄 + `자세한 스펙·오늘 가격 보러 가기 →` 버튼(하단 `buy-cta`와 같은 제휴 링크, `buy_click` `position:'top'`)
5. 제품 사진 5~6장 + 사진마다 짧은 설득 카피(포인트 한 줄 + 본문 1~2줄)
6. 한 줄 정리(✅ 3개) + 솔직 체크
7. 맨 아래 오늘(2026-12-18) 기준 가격·쿠폰·배송 + `최저가 보기 ↗` 제휴 링크 **1개**
8. 대가성 고지
9. `다른 추천 글` (나머지 5개 상품으로 이동)

SEO용으로 페이지마다 `<title>`, `<meta name="description">`, `canonical`, `og:title`,
`og:description`, `og:image`, `twitter:card`, `Article` JSON-LD를 넣었습니다.
`og:image`는 `https://business1968k.github.io/soon-living-pick/assets/posts/{slug}/img1.jpg` 절대 URL입니다.

## 상품 추가·수정하는 법

### 메인 카드 (`index.html`)

`<article class="card" ...>` 하나가 상품 카드 하나입니다.

- `data-id`: 상품 식별용 값
- `data-category`: `season`(계절가전) / `clean`(생활·청소가전) / `kitchen`(주방가전) / `beauty`(뷰티가전) / `living`(생활용품) / `digital`(디지털)
- `data-discount`: 할인율 숫자 (할인율순 정렬에 사용)
- `data-score`: 추천순 점수 = `평점 × ln(리뷰 수)` (리뷰가 많을수록 가중치, 평점이 낮으면 밀림)
- 카드 이미지(`a.card-media`), 제목(`.card-title a`), `자세히 보기` 버튼(`a.btn-detail`)이 모두
  `./posts/{slug}.html`로 연결됩니다.
- `최저가 보기`(`a.btn-buy`)만 `naver.me` 제휴 링크입니다.
- 새 상품을 추가하면 `posts/{slug}.html`을 만들고, 그 페이지의 `다른 추천 글` 목록에도 추가하세요.

### 글 페이지 (`posts/{slug}.html`)

- 사진은 `assets/posts/{slug}/img1.jpg`부터 1200×1200로 넣고 `<img src="../assets/posts/{slug}/imgN.jpg">`로 연결합니다.
- 가격·쿠폰은 `post-buy` 블록에서 고칩니다. 쿠폰이 없으면 `<p class="post-nocoupon">현재 별도 쿠폰 없음</p>`,
  있으면 `<p class="coupon">...</p>`를 씁니다.
- 제휴 링크는 `a.buy-cta`(맨 아래)와 `a.top-offer-btn`(상단) 두 곳에 **같은 href**를 넣습니다.
- `aside.top-offer`는 `div.post-hook` 바로 아래, 첫 번째 `figure.post-photo` 위에 둡니다.
  - `.top-offer-copy`: 글에서 검증한 고민 해결·체감 변화 한 줄. 할인율·가격을 메인 타이틀처럼 크게 외치지 않습니다.
  - `.top-offer-deal`: `45% 할인 · 704,000원` + `무료배송`·적립 같은 혜택을 **작고 깔끔한 보조 한 줄**로. 실제 값만 쓰고 과장·가짜 마감 카운트다운은 금지. 할인 없는 글은 할인율 없이 가격·혜택만 씁니다.
  - `.top-offer-btn`: 문구 `자세한 스펙·오늘 가격 보러 가기 →`, `target="_blank" rel="nofollow sponsored noopener"`, `onclick="gtag('event','buy_click',{product:'{slug}',link_url:this.href,position:'top'});"`

## 지금 들어 있는 값 (2027-01-01 확인 기준)

| 상품 | 글 페이지 | 카테고리 | 정가 → 할인가 | 할인율 | 쿠폰 | 리뷰·평점 |
|---|---|---|---|---|---|---|
| 헤트라스 프리미엄 대용량 디퓨저 500ml×3 선물세트 | `posts/hetras-diffuser.html` | 생활용품 | 52,500 → 25,800원 | 50% | 없음 (배송비 3,000원, 6만 원 이상 무료) | 84,242 · 4.79 |
| 듀플렉스 무드등 초음파 통세척 가습기 3.5L DP-G50UH | `posts/duplex-humidifier.html` | 계절가전 | 36,900 → 23,800원 | 35% | 없음 | 23,117 · 4.81 |
| JMW M5001A PLUS PRO 헤어 드라이기 | `posts/jmw-dryer.html` | 뷰티가전 | 130,000 → 85,000원 | 34% | 알림받기 쿠폰 시 66,000원 · 12/25까지 | 17,044 · 4.88 |
| STENA 올스텐 오븐에어프라이어 대용량 22L | `posts/stena-airfryer.html` | 주방가전 | 398,000 → 298,000원 | 25% | 없음 | 6,349 · 4.83 |
| 한일의료기 탄소매트 바람개비 싱글 | `posts/hanil-heating-mat.html` | 계절가전 | 190,000 → 109,000원 | 42% | 없음 | 5,296 · 4.82 |
| 비브르 무선 청소기 V50 | `posts/vivre-vacuum.html` | 생활·청소가전 | 299,000 → 168,000원 | 43% | 없음 | 2,977 · 4.85 |
| 쿠쿠 건조분쇄형 에코웨일 큐브 2L 음식물처리기 CFD-FNL201DCGW | `posts/cuckoo-ecowell-cube.html` | 주방가전 | 699,000 → 419,000원 | 40% | 없음 (앱 첫 구매 쿠폰 12/19 종료) | 11,012 · 4.83 |
| 쿠쿠 미식 컬렉션 고메큐브 미니 김치냉장고 41L 노블화이트 CKR-CNLL520NW | `posts/cuckoo-gourmet-cube.html` | 주방가전 | 549,000 → 359,000원 | 34% | 앱 전용 선착순 시크릿 10% 쿠폰 시 323,100원 · 12/20까지 | 1,555 · 4.86 |
| 미닉스 미니건조기 3.5kg PRO+ (그레이지) | `posts/minix-mini-dryer.html` | 생활·청소가전 | 519,000 → 339,000원 | 34% | 알림받기 10% 쿠폰(최대 1만원) 시 329,000원 · N+ 멤버십 7% 선착순 쿠폰 시 299,000원(상세페이지 기준) · 앱 첫 구매 10%(최대 3,000원 · 오늘까지) | 3,774 · 4.85 |
| 끌리젠 핸디형 스팀다리미 (klz-si01) | `posts/kklizen-steam-iron.html` | 생활용품 | 99,000 → 74,800원 | 24% | 알림받기 300원 쿠폰 · 앱 첫 구매 10%(최대 3,000원 · 오늘까지) · 2개 구매 시 5,000원 추가 할인 | 16,526 · 4.74 |
| 한경희 UV 침구청소기 HEVS-D100 | `posts/haan-bedding-cleaner.html` | 생활·청소가전 | 189,000 → 99,000원 | 47% | 전 고객 10,000원 쿠폰(12/24 23:59까지) · 알림동의 1,000원 쿠폰 · 앱 첫 구매 10%(최대 3,000원 · 오늘까지) | 22,601 · 4.91 |
| 샥즈 오픈런 프로 2 (링크프라이스) | `posts/shokz-openrun-pro-2.html` | 디지털 | 249,000원 (할인 없음) | 0% | 회원 한정 스트링 백(21,900원) 증정 · 2,490P 적립 · 12/24까지 연말 감사제(101~400번째 구매 회원) | 4,439 · 4.9 |
| 데스커 컴퓨터 책상 2.0 1400x700mm, 화이트 | `posts/desker-computer-desk-2.html` | 생활용품 | 207,000 → 164,000원 | 20% | 알림동의 3% 4,920원(6일 남음) · 앱 첫 구매 3,000원(오늘까지) → 최대 156,080원 · 무료배송·전문 설치 | 32,132 · 4.88 |
| 삼성전자 큐브 무풍 공기청정기 30평형 화이트 A급리퍼 (링크프라이스) | `posts/samsung-cube-air-purifier.html` | 계절가전 | 954,130 → 219,000원 | 77% | 필터 포함(3개월 이내 사용 필터 세척·가공) · 교체 필터 CFX-H101D 별매 · 리모컨 별매 · 무상 3개월 · 무료배송(화물) · 무이자 할부 최대 6개월(12/31까지) | 159 · 4.7 (포토리뷰 94) |
| 바디럽 퓨어썸 컬러 필터 샤워기 아쿠아민트 | `posts/puresome-shower-filter.html` | 생활용품 | 60,900 → 29,900원 | 50% | 별도 쿠폰 없음 · 상세페이지 브랜드 프로모션 '선물대첩' 12/24까지 알림받기 쿠폰 1,000원 더 · 호스 미포함(단품) · 6개월 SET 39,900원 / 1년 SET 49,900원 · 무료배송 | 15,953 · 4.88 |
| 레노버 ThinkPad E14 Gen 7 (AMD) 21T0CTO1WWKR1 (링크프라이스) | `posts/thinkpad-e14-gen7.html` | 디지털 | 1,931,703 → 1,141,977원 | 40% | 12월 할인코드 LVLINKPRICE(12/1~12/31 · 자체 할인가에서 추가 할인) · My Lenovo 리워드 31,140원 · Lenovo Pro 최대 6% · Lenovo Education 100만 원 이상 50,000원 할인 · 무료배송(주문제작 · 1/19 이전 도착 예정) | 65 · 4.6 |
| 테팔 매직핸즈 인덕션 스텐 트라이미 프라이팬 3종 세트 | `posts/tefal-magichands-pan-set.html` | 생활용품 | 100,900 → 54,000원 | 46% | N배송 3,000원(12/23 08:59) · 앱 첫구매 3,000원(12/22 23:59) · 알림동의 1,000원(12/31 23:59) · 무료배송 · 12/27 23:59까지 · 최대구매 2개 · 최대 적립 13,800원 | 7,209 · 4.8 |
| 마샬 액튼 III 블루투스 홈 스피커 (링크프라이스) | `posts/marshall-acton-iii.html` | 디지털 | 460,000 → 349,000원 | 24% | 2026 홀리데이 세일(종료일 미표기) · 3~6 영업일 배송(중국 선전 출고) · 반품 30일(연말 선물 1/31까지) · 온라인 구매 스피커 2년 보증 · 브라운 품절 | 507 · 4.9 |
| 바자르 윈터빌리지 먼지없는 극세사 양면 겨울 차렵이불 SS | `posts/bazaar-wintervillage-blanket.html` | 생활용품 | 79,800 → 43,900원 | 44% | 스토어 전 고객 1,000원 · 앱 첫구매 10% 최대 3,000원(12/22 23:59까지) → 최대 39,900원 · 무료배송 · 할인 종료일 미표기 · 색상 베니스로드·로마브릿지·오슬로밸리(케이프타운 품절) | 3,228 · 4.84 |
| LG 프라엘 써마샷 얼티밋 197g | `posts/lgpral-thermashot-ultimate.html` | 뷰티가전 | 599,000 → 503,000원 | 16% | 알림동의 5,000원 · 앱 첫구매 10% 최대 3,000원(12/23까지 표시) · 라운지 1,000원 → 최대 494,000원 · 무료배송 · 오늘 도착 · 행사 12/10~12/24 · 시즌 한정 쇼핑백 12/31까지 · 할인 종료일 미표기 | 5,956 · 4.79 |
| 아이패드 에어 5세대 M1 리퍼 (링크프라이스) | `posts/ipad-air-5-refurb.html` | 디지털 | 1,099,000 → 659,000원 | 40% | 12/23 하루 한정 5% 추가할인 타임세일 · 재고 4개(A+급 퍼플·블루 Wi-Fi 659,000원 / 스그 셀룰러 풀박스 709,000원 · S·A·A-급 품절) · 블루투스 키보드 무료 증정 · 무료배송 · 무상 A/S 소프트웨어 3년·하드웨어 3개월 | 188 · 5.0 |
| 데스커 600폭 깊은 수납 책장 6단 화이트 | `posts/desker-deep-bookshelf.html` | 생활용품 | 348,000 → 264,000원 | 24% | 알림 동의 5% 쿠폰(13,200원) 시 250,800원 · 5단 254,000원 · 무료배송 · 12/29(화) 도착 예정 · 할인 종료일 미표기 | 5,502 · 4.93 |
| LG 코드제로 25년형 A5 카밍베이지 무선청소기 (링크프라이스) | `posts/lg-codezero-a5.html` | 생활·청소가전 | 650,000 → 430,000원 | 33% | 카드 즉시할인(삼성 14%·롯데 13%·카카오페이 13%·네이버페이 12% 등) 시 최대혜택가 369,800원 · LG 공식몰 399,000원 · 무료배송 · 12/26(토) 설치 가능 · 하이워런티 7,000원으로 최대 5년 무상수리 | 26 · 4.7 |
| 테팔 써모 프로텍트 1.5L 전기포트 스노우 화이트 (KO1401K0) | `posts/tefal-thermo-protect-kettle.html` | 주방가전 | 54,000 → 37,900원 | 29% | 별도 쿠폰 없음 · 다른 판매처 38,980원 · N+단독기획 · 무료배송(제주 +3,000원 · 도서 +5,000원) · 내일 12.24(목) 도착 · 22:00까지 결제 시 새벽도착(멤버십) · 최대 적립 5,985원 · 멤버십 5% 1,516원 | 7,538 · 4.76 |
| 삼성 DV21DG8600BV AI 건조기 21kg 블랙캐비어 | `posts/samsung-ai-dryer-21kg.html` | 생활·청소가전 | 1,799,000 → 1,359,000원 | 24% | 알림받기 쿠폰 20,000원 · 선착순 할인 67,950원 + 103,290원 · 카드 8% 최대 25만원 → 최대 혜택가 1,072,730원 · 무료배송 · 1.2.(토) 도착 · 12개월 무이자 월 113,250원 | 3,131 · 4.92 |
| 조지루시 가열식 살균 가습기 3.1L EE-DCH35K-WM 오프화이트 (링크프라이스) | `posts/zojirushi-humidifier.html` | 계절가전 | 289,000 → 289,000원 (할인 없음) | 0% | 삼성카드 5% 즉시할인 시 274,550원 · 상품명 '15% 비밀쿠폰' 표기(조건 미표기) · 무료배송 · 12/28(월) 도착 · 현대Hmall 베스트 9위 | 154 · 5.0 |
| 쿠쿠 6인용 IH전기압력밥솥 CRP-DHPNL0615FGG (링크프라이스) | `posts/cuckoo-ih-pressure-cooker.html` | 주방가전 | 260,000 → 234,000원 | 10% | 삼성카드 SSG PAY 7만원 이상 시 222,300원 · 무료배송 · 12/29(화) 도착 예정 · SSG MONEY 1.5% 적립 · 쿠쿠 공식브랜드관 | 2,090 · 4.7 |
| 캐치웰 무선 청소기 자동먼지비움 CX PRO 매직타워 N | `posts/catchwell-cx-pro-magic-tower-n.html` | 생활·청소가전 | 499,000 → 299,000원 | 40% | 알림받기 쿠폰 -20,000원 + 포토리뷰 적립 -15,000원 → 최대 체감가 264,000원 · 물걸레 키트 세트 358,000원(체감 323,000원) · 무료배송(제주·도서 3,000원) · 내일 12.25(금) 도착 · 21:00까지 결제 시 새벽도착 | 19,849 · 4.83 |
| 신일 스퀘어 서라운드 하이라이트 전기히터 | `posts/shinil-square-surround-heater.html` | 계절가전 | 213,000 → 149,000원 | 30% | 무료배송(제주·도서 5,000원) · 내일 12.26(토) 도착 · 전용 보관커버 100% 증정 · 12개월 무이자 · 최대 적립 26,500원 | 242 · 4.76 |
| 드리미 L40s Pro Ultra 로봇청소기 (링크프라이스) | `posts/dreame-l40s-pro-ultra.html` | 생활·청소가전 | 1,290,000 → 704,000원 | 45% | 무료배송 · CJ택배 · 하나카드 최대 1,500원 할인 시 702,500원 · 무이자 최대 12개월 · 최대 적립 34,160원 · 베이스 양옆 5cm·전면 1m 여유 · 직배수 키트 별도 | 186 · 4.6 |
| 듀플렉스 저소음 공기정화 제습기 11L D11 | `posts/duplex-dehumidifier-d11.html` | 계절가전 | 198,000 → 118,000원 | 40% | 앱 첫 구매 10% 쿠폰(최대 3,000원) 시 115,000원(12/25까지) · 무료배송(제주·도서 3,000원) · 평균 2일 이내 도착 · 최대 적립 19,500원 · 최대 12개월 무이자 | 6,967 · 4.83 |
| 쿠쿠 인스퓨어 EASY 필터 비데 CBT-G1032MW (링크프라이스) | `posts/cuckoo-bidet-cbt-g1032mw.html` | 생활·청소가전 | 240,000 → 223,440원 | 7% | 쿠폰가 223,440원(2% 할인 235,200원→쿠폰) · 삼성페이 롯데카드 시 207,800원 · 무료배송(12/30 도착 80%) · 셀프설치 · 필터 2개 포함 · 1일 최대 1개 | 113 · 4.7 |
| 뜨숨 1인용 전기매트 싱글 차콜 (EMF 탄소매트) | `posts/desoom-carbon-mat.html` | 계절가전 | 99,000 → 39,900원 | 59% | 앱 첫 구매 10% 쿠폰(최대 3,000원) 시 36,900원(12/25까지) · 무료배송 · 12.30(수) 도착 98% · 9단계 온도·4단계 타이머·15시간 자동 꺼짐 · 원적외선 0.895 · 워셔블 · 2년 무상 A/S · 선착순 보관가방 | 7,143 · 4.87 |
| 하임셰프 70L 8인용 UV+열풍 식기건조기 HTD-3500 | `posts/haimchef-htd3500-dish-dryer.html` | 주방가전 | 349,000 → 199,000원 | 42% | 최대할인가 196,000원 표시 · 오늘끝딜 2일 남음 · 무료배송(오늘 도착) · UV-C LED+70~80도 열풍 9종 99% 살균 · SUS304 · 음성 안내 | 374 · 4.86 |
| 브루네 B125 자연기화식 가습기 11L (링크프라이스) | `posts/brune-b125-humidifier.html` | 계절가전 | 399,000 → 389,000원 | 3% | 롯데/NH농협카드 5% 청구할인 시 369,550원 · 무료배송 · 오후 2시 전 주문 시 당일발송 · 11L · 60㎡(18평) · 20W · 독일 제조 · 2년 무상 A/S · 필터 3매입 75,000원 별매 · 포토후기 시 트롤리 증정 | 1,095 · 4.9 (98점) |
| 휴롬 착즙기 H410 6색 | `posts/hurom-h410.html` | 주방가전 | 499,000 → 369,000원 | 26% | 알림동의 1,000원 · 앱 첫 구매 최대 3,000원(오늘까지) 쿠폰 시 365,000원 · 무료배송 · 지금 결제 시 내일 12.27(일) 도착 · 1.8L 메가 호퍼 · 70RPM 저온 저속 착즙 · 분리 세척 · 6색 | 8,543 · 4.89 |
| 키친아트 줄리엣 세라믹 냄비 3종세트 (링크프라이스) | `posts/kitchenart-juliet-pot-set.html` | 생활용품 | 45,900원 (할인율 표기 없음) | 0% | 무료배송(제주 3,500 · 도서 5,000 추가) · 무이자 최대 6개월 · 별도 쿠폰 없음 · 양수 16 · 편수 18 · 양수 20cm · 세라믹 코팅 · 강화유리 뚜껑 · 가스·하이라이트·할로겐·식세기 OK, 인덕션·전자레인지 불가 · 한국 제조 | 139 · 4.5 |
| 보아르 에이블 듀얼 오븐 에어프라이어 23L 스텐 | `posts/voar-able-dual-oven-23l.html` | 주방가전 | 157,900 → 129,000원 | 18% | 알림·광고수신 동의 1,000원 쿠폰 시 128,000원 · 무료배송 · 12.29.(화) 도착 · 최대 적립 19,650원 · 상하 6열선 듀얼 히팅 · 23L 3단 · 올스텐 · 다이얼 4개 · 로티세리 옵션 +19,900원 | 8,362 · 4.78 |
| 락앤락 바로한끼 도자기 밥용기 아이보리 250ml 4P | `posts/locknlock-ceramic-rice-bowl-4p.html` | 생활용품 | 33,000 → 19,800원 | 40% | 배송비 3,000원(30,000원 이상 무료) · 내일 12.28.(월) 도착 · 최대 적립 3,120원 · 도자기 250ml 4개 + 실리콘 뚜껑 4개 · 스팀홀 · 냉동·전자레인지·식세기·오븐 사용 · 355ml 4P 23,400원 | 4,073 · 4.86 |
| 마더슬립 3단 접이식 매트리스 퀸+경추베개 2개 (링크프라이스) | `posts/mothersleep-3fold-mattress.html` | 생활용품 | 198,000원 (할인 표기 없음) | 0% | 무이자 10개월(월 19,800원) · 무료배송(로젠택배) · 12/29(화) 배송예정 · 제주·도서산간 배송 불가 · 경추베개 2개(색상 랜덤) · 3단 접이식 퀸 1500×2000×120mm · 슈퍼싱글 178,000원 · 별도 쿠폰 없음 | 72 · 4.5 |
| [정보·비교] 착즙기 세척·찌꺼기 줄이는 법, 휴롬 H410 vs H400 | `posts/juicer-cleaning-hurom-h410-vs-h400.html` | 주방가전 | H410 499,000 → 399,000원 (20%) · H400 499,000 → 329,000원 (34%) | 20% | H410 399,000원 · H400 329,000원 · 정가 499,000원 동일 · 멀티스크루 이지클린 · H400 2L·550ml·90RPM·6.7kg / H410 1.8L·450ml·70RPM·5.4kg·6색 · 제휴 링크는 H410 | 8,548 · 4.89 (H410) / 4,969 · 4.87 (H400) |
| 쿠쿠 본사직영 20L 전자레인지 CMW-A201DW (링크프라이스) | `posts/cuckoo-20l-microwave-cmw-a201dw.html` | 주방가전 | 99,000 → 52,820원 (쿠폰 적용가 · 쿠폰 전 61,380원) | 46% | 쿠폰(쿠쿠 12% 중복할인) 받으면 52,820원 · 무료배송(1.5만원 이상) · 스타배송 내일(12/28) 도착보장 · 최대구매수량 1개 · 최대 적립 6,338원 · 20L · 1,050W(최대 700W 출력) · 5단계 다이얼 · 최대 35분 · 푸시 도어 | 4,080 · 4.6 |
| 식스비 듀얼케어 음파전동칫솔 | `posts/sixbee-dualcare-toothbrush.html` | 뷰티가전 | 49,800 → 39,800원 | 20% | 무료배송(제주·도서 3,000원 추가) · 지금 결제 시 12.28.(월) 발송 · 12.30.(수) 도착 확률 98% · 최대 적립 6,420원 · 멤버십 5% 1,592원 · 5모드×3단계 강도 · 7종 교체 헤드 · 분당 최대 46,000회 · 2분 양치 가이드(30초 알림) · IPX7 · 1,500mAh · 최대 60일 · 증정 헤드 3종 | 15,173 · 4.77 |
| 쿠쿠 파워클론 Slim 무선청소기 CVC-G820NWM 노블화이트 (제목: 쿠쿠 파워클론 청소기, 47% 19만원대 정리) | `posts/cuckoo-powerclone-slim-cvc-g820nwm.html` | 생활·청소가전 | 379,000 → 199,000원 | 47% | 무료배송(제주·도서 5,000원 추가) · 지금 결제 시 12.30.(수) 도착 확률 93% · 최대구매 3개(1인) · 최대 적립 50,050원 · 멤버십 15% 추가 29,850원 · 체감 1.2kg(전체 1.85kg) · 305W 모터 · 교체형 배터리 2,000mAh · 1단 55분/2단 28분/3단 8분 · 5단계 필터 · 스탠드 충전 거치대 | 7,682 · 4.77 |
| 대상웰라이프 루테인 지아잔틴 3박스 (링크프라이스) | `posts/daesang-wellife-lutein-zeaxanthin.html` | 생활용품 | 90,000 → 25,900원 | 71% | 무료배송 · W멤버십 24,080원 · 구매확정 시 적립금 1,000원 + 꿀자몽홍삼 3포 증정 · 홀리데이 최대 20% 쿠폰 3종 · 첫구매 3,000원 쿠폰 · 홀리데이 페스타 12/21~12/30 · 3박스 90캡슐(90일분) · 루테인지아잔틴복합추출물 20mg + 비타민A·B2·B6·B12·C·E·아연 · 1일 1회 1캡슐 · PTP 낱개 포장 | 2,468 · 4.9 |
| [정보·비교] 가습기 3종 비교, 전기요금과 세척 뭐가 다를까 | `posts/humidifier-3types-comparison.html` | 계절가전 | 초음파 듀플렉스 36,900 → 23,800원 (35%) · 가열식 조지루시 289,000원 · 자연기화 브루네 389,000원 | 35% | 전기요금: 자연기화 20W 월 약 1,000원 · 초음파 25W 월 약 1,300원 · 가열식 680W 월 약 3.5만원(하루 8시간·30일·214.6원/kWh 가정) · 세척: 초음파 통세척 / 가열식 필터 없이 토출구+구연산 1~2개월 / 자연기화 바이오워터필터 3매입 75,000원 · 제휴 링크는 듀플렉스 초음파 | 23,117 · 4.81 (듀플렉스) / 154 · 5.0 (조지루시) / 1,095 · 98점 (브루네) |
| 알콘 데일리스 토탈 원 1팩 30개 (링크프라이스 · 렌즈뱅크) | `posts/alcon-dailies-total-one.html` | 생활용품 | 48,000 → 38,000원 | 21% | 1팩 30개(한쪽 눈 30일분) · 양쪽 눈 2팩 76,000원 · 10만 원 이상 무료배송 · 12/27(일) 오후 5시 이후 주문은 1/4(월)부터 순차 발송(해외직구 1~2주) · 표면 함수율 80% 이상 / 내부 33% · DK/T 140 · BC 8.5 · DIA 14.1 · 도수 -0.50~-10.00 · 싱가포르 법인 해외직구(카드 해외원화결제 2~3% 차이 가능) | 1,485 · 4.98 |
| 필립스 1200시리즈 전자동 커피머신 라떼클래식 EP1220/19 (제목: 필립스 전자동 커피머신, 40% 36만원대 정리) | `posts/philips-1200-latteclassic-ep1220.html` | 주방가전 | 620,000 → 369,000원 | 40% | 무료배송 · 지금 결제 시 내일 12.29.(화) 도착 · 최대 적립 43,680원 · 12개월 무이자 월 30,750원 · 15bar · 물통 1.8L · 원두통 275g · 분쇄 12단계 · 스팀봉(부품 2개) · 분리형 추출 그룹 · 246×371×433mm · 7.5kg · 아쿠아클린 필터 미포함 | 10,041 · 4.86 |
| 미닉스 무설치 식기세척기 PRO MNDW-110G (제목: 미닉스 무설치 식기세척기 PRO, 45% 33만원대 정리) | `posts/minix-mini-dishwasher-pro.html` | 주방가전 | 619,000 → 339,000원 | 45% | 무료배송 · 모레 12.31.(목) 도착 확률 96% · 최대 적립 77,380원 · 12개월 무이자 월 28,250원 · 1~4인용 · 2단 트레이 · 6가지 세척 모드 · 55℃ 안심건조 · 자동 문 열림 · 24시간 안심보관 · 435×420×430mm · 10.5kg · 최대 850W · 그레이지·차콜그레이·오트밀베이지 | 5,091 · 4.75 |
| 비쎌 슬림 스팀청소기 BA-BS2233S (제목: 비쎌 슬림 스팀청소기, 24만원대 100°C 스팀 정리) | `posts/bissell-slim-steam-mop.html` | 생활·청소가전 | 248,000원 (할인율 표기 없음) | 0% | 무료배송 · 내일ON다 12:30까지 주문 시 내일 도착 · 최대 2개 구매 · L.POINT 최대 124P · 무이자 최대 6개월 · 삼성월렛 최대 8% · 100°C 스팀 · 1.24kg · 350ml 물탱크 · 13종 노즐 · 7.6m 코드 | 143 · 4.9 |
| [정보·비교] 전기히터 vs 탄소매트, 전기요금과 안전 뭐가 다를까 | `posts/heater-vs-carbon-mat.html` | 계절가전 | 신일 히터 149,000원 (30%) · 뜨숨 탄소매트 49,800원 (49%) | 30% | 전기요금: 히터 1단 260W 월 약 1.3만원 · 3단 680W 3.5만원 · 9단 1,800W 9.3만원(도달 시 0~200W 유지) / 매트 싱글 101W 월 약 5,200원 · 더블 140W 7,200원(하루 8시간·30일·214.6원/kWh 가정) · 안전: 히터 5중 안전장치 / 매트 15시간 자동 꺼짐 · 저온화상 902건 중 20대 24.7% · 제휴 링크는 신일 히터(+뜨숨 링크 별도) | 263 · 4.77 (신일) / 7,183 · 4.87 (뜨숨) |
| 에코센스 히트락 올트라이탄 밀폐용기 14개 세트 (링크프라이스) | `posts/ecosense-hitlock-container-14.html` | 생활용품 | 79,800원 (할인율 표기 없음 · TV상품) | 0% | 무료배송(일부 지역 제외 / 최대 3일 이내) · 롯데·NH카드 5% 할인 시 예상 결제가 75,810원 · 최대 적립 900P · 무이자 할부 · 350ml 4·660ml 4·700ml 2·1.2L 2·2.5L 2(핸들형) · 100% 트라이탄 · BPA FREE · 전자레인지·식기세척기·열탕 소독 가능(오븐 불가) | 2,386 · 4.8 |
| [정보·비교] 무선청소기 vs 로봇청소기, 퇴근 후 뭐가 편할까 | `posts/wireless-vs-robot-vacuum.html` | 생활·청소가전 | 쿠쿠 199,000원 (47%) · 캐치웰 299,000원 (40%) · 드리미 692,580원 (46%) | 47% | 무게·먼지 비움·가격 3종 비교: 쿠쿠 파워클론 Slim 체감 1.2kg·305W·1단 55분 / 캐치웰 CX PRO 매직타워 N 1800W 자동 먼지비움·3L 봉투·2.4kg / 드리미 L40s Pro Ultra 75℃ 온수 세척·19,000Pa·최대 100일 자동 비우기 · 제휴 링크 3개(쿠쿠·캐치웰 naver.me + 드리미 링크프라이스) | 7,689 · 4.77 (쿠쿠) / 20,048 · 4.83 (캐치웰) / 186 · 4.6 (드리미) |
| 홈앤미 튼튼한 대형 접이식 4단 빨래건조대+건조망 | `posts/homenme-4tier-drying-rack.html` | 생활용품 | 64,900 → 56,800원 | 12% | 무료배송(제주·도서 8,000원 추가) · 내일 12.31.(목) 도착 확률 92% · 스틸 4단 + 보조날개 + 전용 건조망(7,500원 상당) 포함 · 최대하중 30kg · 접이식 다리 | 25,048 · 4.88 |
| 더플레오 코지 니트극세사 베딩세트 (SK) (링크프라이스) | `posts/thepleo-cozy-knit-fleece-bedding-set.html` | 생활용품 | 69,900 → 59,420원 | 15% | 무료배송(최대 3일 이내) · 삼성·하나카드 5% 즉시할인 시 56,450원(12/30~31 · 5만원 이상) · 차렵이불 1장+패드 1장+베개커버 2장+무릎담요 1장 · 폴리에스터 100% · 패드 논슬립 · 찬물 울코스 단독세탁(건조기 금지) · 아이보리·블루·핑크 | 3,215 · 4.8 |
| LG전자 디오스 3구 인덕션 빌트인 BEI3QRBLE (링크프라이스) | `posts/lg-diode-3burner-induction-bei3qrble.html` | 주방가전 | 1,112,000 → 710,000원 | 36% | 무료배송 · 카드/페이 즉시할인(삼성 14%·롯데 13%·카카오페이 13%·네이버페이 12% 등) 시 최대 610,600원 · 최대 6개월 무이자 · 3구 3,400W · 쿼드 인버터 최대 2.3배 · 21종 안전장치 · 에너지 1등급 · 빌트인/프리스탠딩 | 154 · 4.8 |
| [정보·비교] 전자동 vs 캡슐 커피머신, 한 잔 값 뭐가 다를까 | `posts/bean-to-cup-vs-capsule-coffee.html` | 주방가전 | 필립스 전자동 620,000 → 369,000원 (40%) · 버츄오 팝 93,330 → 84,000원 (9%) | 40% | 한 잔 유지비: 원두 1샷 10g·1kg 28,900원 가정 시 약 290원 / 버츄오 캡슐 1개 1,000~1,150원 · 기기값 차이 285,000원(하루 1잔 약 1년, 2잔 6개월) · 세척: 필립스 추출 그룹 분리 헹굼·스팀봉 수동·아쿠아클린 필터 별매(22,500원) / 버츄오 팝 수거함 자동 5~8개·물통 560ml · 크기: 필립스 246×371×433mm·7.5kg / 버츄오 팝 136×426×250mm·3.5kg·받침대 4cm 고정 · 제휴 링크 2개(필립스 naver.me + 버츄오 팝 링크프라이스) | 10,047 · 4.86 (필립스) / 151 · 4.7 (버츄오 팝) |
| 캘리코튼 산타바버라 호텔 수건 40수 수피마 10장 세트 (제목: 캘리코튼 호텔 수건 10장, 28% 14만원대 정리) | `posts/calicotton-santa-barbara-towel-10.html` | 생활용품 | 200,000 → 143,000원 | 28% | 무료배송(제주·도서 3,000원 추가) · 오늘 12.31.(목) 도착 · 5장+5장 두 컬러 선택(17가지) · 수피마 100%·40수·90×40cm·200g·약 556gsm · OEKO-TEX 클래스 1 · 쿠폰 적용 시 142,000원 · 멤버십 최대 21,450원 적립 | 3,263 · 4.87 |
| LG전자 26년형 5벌 스타일러 SC5MSR41S (에센스화이트-화이트) (링크프라이스 · 롯데하이마트) | `posts/lg-styler-sc5msr41s.html` | 생활·청소가전 | 1,740,000 → 1,490,000원 | 14% | 카드/페이 즉시할인 시 최대 1,281,400원 · 무료배송 · 최대 12개월 무이자 · 하이워런티 21,000원(최대 5년, 선택) · 듀얼 트루스팀 · AI 스타일링·건조 · 다이내믹 무빙행어(분당 350회) · 실내 제습(24시간 최대 10L) · 600×1,965×620mm·81kg · 옷걸이 5개 기본 포함 · 이불 1.5kg 이하 권장 | 20 · 5.0 |
| 프롬비 따뜻샤워 고효율 PTC 욕실온풍기 FF254H (링크프라이스 · G마켓) | `posts/fromb-bathroom-heater-ff254h.html` | 계절가전 | 79,800 → 49,320원 | 38% | 8% 쿠폰(4,280원 · ~12/31) 받으면 49,320원 · 무료배송 · 1/5(화) 도착보장 · 최대 5,918원 적립 · 꼭 현대카드 7% 추가 3,452원 · PTC 세라믹 2초 발열 · 3단계(송풍 25W·온풍·열풍) · 정격 2,000W · IP22 · 45dB · 무타공 벽걸이·탈부착 타월 행거 · 30㎡(약 9평) · 31.4×39cm(본체 29.5cm)·두께 9cm·2.09kg | 384 · 4.6 |
| [PC·IT·AI] 인텔 N150 vs N100 미니PC, 지금 사면 뭐가 다를까 | `posts/n150-vs-n100-minipc.html` | PC·IT·AI | N150 617,640 → 7% 쿠폰가 574,410원 · N100 623,920 → 580,250원 | 7% | 인텔 ARK 공식 스펙(N150 터보 3.6GHz·그래픽 1.0GHz vs N100 3.4GHz·750MHz, 둘 다 4코어·6MB·6W·16GB 싱글 채널·PCIe 3.0 9레인) · PassMark 5,312 vs 5,304 · MSI Cubi NUC TWG N150 8GB·256GB·윈도우11 (G마켓 아리젠컴퓨터 상품 4825102864, 7% 깜짝쿠폰 43,230원 ~1/29, 무료배송, 1/5 도착 예정, 구매 21건, 상품평 0) | 0 · 없음 |
| 코모도 리빙박스 수납 정리함 S 28L (제목: 코모도 리빙박스 S 28L, 36% 1만원대 정리) | `posts/komodo-living-box-s28l.html` | 생활용품 | 31,000 → 19,800원 | 36% | 배송비 4,000원(60,000원 이상 무료) · 1/5(화) 도착 표시 · 최대 적립 3,920원(조건부) · 옵션 S 28L 19,800원 / M 40L +5,000원 / L 60L +8,000원 / XL 80L +15,000원 / 우디 40L +10,000원 · 41×29.5×24.5cm · PP·ABS · 양방향 도어·상부 개방·원터치 잠금·적층·탈착식 바퀴·접으면 부피 약 1/4 · 하판 20kg | 3,803 · 4.86 |
| 뷰하우스 방한 암막커튼 (제목: 뷰하우스 방한 암막커튼, 11% 3만원대 이중 보온) | `posts/viewhouse-thermal-curtain.html` | 생활용품 | 36,000 → 31,800원~ | 11% | 쿠폰 시 최대 16% 30,210원~ · 1월 쿠폰 20,000원 받기 표시 · 무료배송(롯데택배) · 1/5(화) 이내 도착 예정 · 최대 16개월 무이자 · 최대 적립 2,078P · 고주파 압착 마이크로 화이버 솜 · 보온율 65.5%·60.3%(FITI) · 자외선 차단 UV-A 99%대·UV-B 99%대 · 발수 코팅 · 색상 9종(기본 7색 31,800원~, 심플리본·레인보우도트 33,800원~) · 사이즈 중형 145×240 / 대형 225×240 / 특대형 265×240cm 1장 · 구성 커튼 1장+후사고리+커튼끈 · 폴리에스터 100% · 중형 1.4~1.8kg · 아일렛(봉 25mm 권장)·듀얼핀(핀 14/20/24개) · 30℃ 약하게 세탁 | 557 · 4.6 |
| 삼성 그랑데 드럼세탁기 WF21T6000KW 21kg (제목: 삼성 드럼세탁기 21kg, 카드가 69만원대 23% 정리) | `posts/samsung-drum-washer-wf21t6000kw.html` | 생활·청소가전 | 905,000 → 825,000원 | 8% | 카드/페이 즉시할인(삼성·현대 16%·롯데·카카오페이 15%·네이버페이 13%) 시 최대혜택가 693,000원 · 무료배송(도서산간 추가) · 12개월 무이자 · 버블워시 · 초강력 워터샷 · 무세제통세척+ · 삶음 99.9% 살균(Intertek) · 21kg · 1등급 · 686×984×796mm · 92kg · 리뷰 201 · 평점 4.7 · 6,580명 선택 | 201 · 4.7 |
| [PC·IT·AI] Make vs Zapier vs n8n, 1인 사업자 자동화 어디부터 시작할까 | `posts/make-vs-zapier-vs-n8n.html` | PC·IT·AI | 정보·비교(제휴 링크 없음) | 0% | Zapier task(성공 액션) · Make credit(모듈 실행) · n8n execution(워크플로 1회) · 2027-01-01 공식 가격: Free 100 tasks / 1,000 credits / Community 셀프호스팅 무료 · 최저 유료 Make Core $9·Zapier Professional $19.99·n8n Starter €20(연간 결제 월) · 폴링·스케줄 함정 · 사진 6장 직접 제작 카드 | — |
| [PC·IT·AI] AI PC 40 TOPS 의미, 로컬 LLM 병목은 램 대역폭 | `posts/ai-pc-40-tops-memory-bandwidth.html` | PC·IT·AI | 정보·비교(제휴 링크 없음) | 0% | Microsoft Copilot+ PC 최소 기준: NPU 40+ TOPS · 램 16GB DDR5/LPDDR5 · SSD 256GB SSD/UFS (해당 칩: AMD 라이젠 AI 300·400 / Intel 코어 울트라 200V·300V / 스냅드래곤 X) · TOPS=1초에 1조 번 연산, 제조사 '최대·INT8' · Intel 200V NPU 최대 48 TOPS(플랫폼 120), Series 3 50 TOPS(LPDDR5X-9600), 200S 데스크톱 NPU 13 TOPS · AMD 라이젠 AI 300 50 TOPS(LPDDR5X-8000), 400 60 TOPS, AI Max+ 395 50 TOPS·256비트 256 GB/s · Snapdragon X Elite 45 TOPS 135 GB/s, X2 Elite Extreme 80 TOPS 228 GB/s · Apple M4 38 TOPS 120 GB/s, M4 Pro 273 GB/s, M4 Max 546 GB/s · 토큰 생성 상한 ≈ 램 대역폭 ÷ 모델 크기 (Arm Learning Paths, llama.cpp decode) · llama3.1:8b Q4_K_M 4.9GB → 120 GB/s 약 24토큰/초, 256 GB/s 약 52토큰/초(이론) · Ollama 하드웨어 지원 문서에 NPU 없음(NVIDIA·AMD Radeon·Apple Metal·Vulkan) · 사진 6장 직접 제작 카드 | — |
| 쿠쿠 인스퓨어 헤리티지 공기청정기 28평형 AC-28AHNL20FNW (제목: 쿠쿠 인스퓨어 헤리티지 공기청정기, 32% 50만원대 정리) | `posts/cuckoo-inspure-heritage-air-purifier.html` | 계절가전 | 759,000 → 509,000원 | 32% | 무료배송 · 1/2(토) 오늘 도착(결제 마감 전) · 알림동의 쿠폰 1,000원 · 최대 적립 28,645원(멤버십 시 최대 92,991원) · 1인 3개 · 판매자 쿠쿠전자 · 옵션 어스웜화이트 / IoT 화이트(+110,000원) · 93㎡(28평) · BLDC 모터·멀티블레이드 팬 · 최저소음 21dB(취침모드) · 4단계 토탈케어 필터(프리필터+0.01㎛ 99.999% 집진·탈취, 기능성 필터 별매·CA 인증) · PM1.0/2.5/10·TVOC 센서 · 8단계 청정도 표시 · 환기 알림 · 히든 디스플레이 · 3단계 무드램프 · 이동식 바퀴 · 소비전력 75W · 에너지효율 2등급 · 320×350×880mm · 15kg | 4,934 · 4.86 |
| [정보·비교] 가열식 가습기 구연산 세척법, 락스랑 섞지 마세요 | `posts/heated-humidifier-citric-acid.html` | 계절가전 | 조지루시 가열식 289,000원 · 듀플렉스 초음파 36,900 → 23,800원 (35%) | 35% | 조지루시 공식 FAQ: 식용 구연산 100% 30g · 최대 표시선 · '저소음 가열' 3초 · 약 1시간 30분 · 1~2주에 한 번 · 식으면 버리고 헹굼 / 르젠 설명서: 뜨거운 물+구연산 한 스푼·30분·끓이지 않기·환기 / LG전자 고객지원: 물 10L에 구연산 30g·30분~1시간 / 2011 정부 세척요령: 이틀마다 스펀지·주 1회 중성세제·3회 이상 헹굼·락스·산성 세제 금지 / 구연산+락스 = 염소가스(국립재난안전연구원 3.2ppm) · 제휴 링크 2개(조지루시·듀플렉스) | 151 · 5.0 (조지루시) / 23,117 · 4.81 (듀플렉스) |
| 매직퓨어 싱크대 정수기 (제목: 매직퓨어 싱크대 정수기, 필터 3개 포함 99,000원) | `posts/magicpure-sink-water-purifier.html` | 주방가전 | 99,000원 (할인 표기 없음) | 0% | 삼성카드 5% 청구할인 시 94,050원 · 무료배송 · 무이자 최대 10개월 · 1/8(금) 도착 예정 · 본품(필터 1개 내장)+리필 필터 3개 · 코브라형/일반형(핸디형) 택1 · 유효정수량 500L · 평균 3~5개월 교체 · KC 위생안전기준 인증 KCW-2024-0116 · 만족도 88점 | 32 · 4.4 (88점) |

추천순 점수(평점 × ln 리뷰 수): 쿠쿠 인스퓨어 헤리티지 공기청정기 41.33(4.86×ln 4,934) → 브루네 B125 가습기 34.29 → 디퓨저 54.33 → 데스커 컴퓨터 책상 2.0 50.64 → 데스커 600폭 깊은 수납 책장 6단 42.46 → 한경희 침구청소기 49.23 → 가습기 48.33 → 드라이기 47.55 → 퓨어썸 컬러 필터 샤워기 47.23 → 스팀다리미 46.04 → 음식물처리기 44.95 → 테팔 매직핸즈 프라이팬 3종 42.64 → 에어프라이어 42.29 → LG 프라엘 써마샷 얼티밋 41.64 → 탄소매트 41.33 → 샥즈 오픈런 프로 2 41.15 → 미니건조기 39.94 → 바자르 극세사 차렵이불 39.11 → 청소기 38.79 → 김치냉장고 35.72 → 마샬 액튼 III 30.52 → 삼성 큐브 무풍 공기청정기 30평형 23.82 → 아이패드 에어 5세대 M1 리퍼 26.18 → 레노버 ThinkPad E14 Gen 7 19.20 → LG 코드제로 A5 15.31 → 테팔 써모 프로텍트 1.5L 전기포트 42.50 → 삼성 AI 건조기 21kg 39.60 → 조지루시 가열식 살균 가습기 3.1L 25.18 → 쿠쿠 6인용 IH전기압력밥솥 35.93 캐치웰 CX PRO 매직타워 N 47.80 → 신일 스퀘어 서라운드 하이라이트 전기히터 26.13 → 드리미 L40s Pro Ultra 로봇청소기 24.04 → 듀플렉스 제습기 11L D11 42.74 → 쿠쿠 인스퓨어 비데 CBT-G1032MW 22.22 → 뜨숨 탄소매트 싱글 43.22 → 하임셰프 70L 식기건조기 28.79 → 휴롬 착즙기 H410 44.27 → 키친아트 줄리엣 세라믹 냄비 3종세트 22.21 → 보아르 에이블 듀얼 오븐 에어프라이어 23L 43.17 → 마더슬립 3단 접이식 매트리스 19.24 → [정보·비교] 착즙기 세척·휴롬 H410 vs H400 44.27 → 식스비 듀얼케어 음파전동칫솔 45.92 → 쿠쿠 파워클론 Slim 무선청소기 42.68 → 대상웰라이프 루테인 지아잔틴 38.27 → [정보·비교] 가습기 3종 비교 48.33 → 알콘 데일리스 토탈 원 36.37 → 필립스 1200 라떼클래식 EP1220/19 44.78 → 미닉스 무설치 식기세척기 PRO 40.54 → 비쎌 슬림 스팀청소기 24.32 → [정보·비교] 전기히터 vs 탄소매트 26.58 → 에코센스 히트락 밀폐용기 14종 37.33 → [정보·비교] 무선청소기 vs 로봇청소기 48.42 → 홈앤미 4단 빨래건조대 49.43 → 더플레오 극세사 베딩세트 38.76 → LG 디오스 3구 인덕션 BEI3QRBLE 24.18 → [정보·비교] 전자동 vs 캡슐 커피머신 44.12 → LG 스타일러 5벌 SC5MSR41S 14.98 → 프롬비 욕실온풍기 FF254H 27.37 → 뷰하우스 방한 암막커튼 29.08 → 삼성 그랑데 드럼세탁기 WF21T6000KW 24.93. 매직퓨어 싱크대 정수기 15.25(4.4×ln 32).

가격·쿠폰은 확인 시점 값입니다. 쿠폰 기한이 지나면 `index.html` 카드·각 글 페이지 `post-buy` 블록·푸터의
기준일("가격·쿠폰은 2026년 12월 27일 기준 확인값이에요")을 함께 고쳐 주세요.

## 제휴 링크

| 상품 | 제휴 링크 |
|---|---|
| 헤트라스 디퓨저 | https://naver.me/5o03grfz |
| 듀플렉스 가습기 | https://naver.me/5t7wdmsJ |
| JMW 드라이기 | https://naver.me/GsBNhMXv |
| STENA 에어프라이어 | https://naver.me/G5kVGKq8 |
| 한일의료기 탄소매트 | https://naver.me/FvT6PIOF |
| 비브르 청소기 V50 | https://naver.me/G5kV9BY2 |
| 쿠쿠 에코웨일 큐브 2L | https://naver.me/5jXyzKZo |
| 쿠쿠 고메큐브 미니 김치냉장고 41L | https://naver.me/FAAKrJCi |
| 미닉스 미니건조기 3.5kg PRO+ | https://naver.me/5FDAhxyc |
| 끌리젠 핸디형 스팀다리미 | https://naver.me/5FDAhRIB |
| 한경희 UV 침구청소기 HEVS-D100 | https://naver.me/G4dcGTQz |
| 샥즈 오픈런 프로 2 (링크프라이스) | https://lpweb.kr/click.php?m=shockzkr&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fshokz.co.kr%2Fshop%2Fopenrun-pro2 |
| 데스커 컴퓨터 책상 2.0 1400x700mm | https://naver.me/5HyzpBNu |
| 삼성 큐브 무풍 공기청정기 30평형 (링크프라이스) | https://lpweb.kr/click.php?m=newper&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.newpermarket.com%2FshopProduct%2F30032769 |
| 퓨어썸 컬러 필터 샤워기 아쿠아민트 | https://naver.me/5IfjLMmN |
| 레노버 ThinkPad E14 Gen 7 (링크프라이스) | https://lpweb.kr/click.php?m=lenovo&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.lenovo.com%2Fkr%2Fko%2Fp%2Flaptops%2Fthinkpad%2Fthinkpade%2Flenovo-thinkpad-e14-gen-7-14-inch-amd-laptop%2F21t0cto1wwkr1 |
| 테팔 매직핸즈 인덕션 스텐 프라이팬 3종 세트 | https://naver.me/GSQK3uyU |
| 마샬 액튼 III 블루투스 홈 스피커 (링크프라이스) | https://lpweb.kr/click.php?m=marshall&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.marshallheadphones.com%2Fkr%2Fko%2Fproduct%2Facton-iii%3Fpid%3D1009086 |
| 바자르 극세사 차렵이불 SS | https://naver.me/5Ol7o2iG |
| LG 프라엘 써마샷 얼티밋 | https://naver.me/FLEYTlav |
| 아이패드 에어 5세대 M1 리퍼 (링크프라이스) | https://lpweb.kr/click.php?m=refurlab&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.refurlab.com%2Fgoods%2Fgoods_view.php%3FgoodsNo%3D1000024199%26utm_source%3Dlinkprice%26utm_medium%3Daffiliate%26utm_campaign%3DA100712587 |
| 데스커 600폭 깊은 수납 책장 6단 | https://naver.me/5JqhISko |
| LG 코드제로 25년형 A5 무선청소기 (링크프라이스) | https://lpweb.kr/click.php?m=himart&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.e-himart.co.kr%2Fapp%2Fgoods%2FgoodsDetail%3FgoodsNo%3D0039459260 |
| 테팔 써모 프로텍트 1.5L 전기포트 스노우 화이트 | https://naver.me/Gi0VBL47 |
| 삼성 DV21DG8600BV AI 건조기 21kg (삼성공식인증점 회산디지털) | https://naver.me/GCJydGOn |
| 조지루시 가열식 살균 가습기 3.1L (링크프라이스) | https://lpweb.kr/click.php?m=hmall&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.hmall.com%2Fmd%2Fpda%2FitemPtc%3FslitmCd%3D2240140847 |
| 쿠쿠 6인용 IH전기압력밥솥 CRP-DHPNL0615FGG (링크프라이스) | https://lpweb.kr/click.php?m=emart&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Femart.ssg.com%2Fitem%2FitemView.ssg%3FitemId%3D1000037478300%26siteNo%3D6001%26salestrNo%3D6005 |
| 캐치웰 CX PRO 매직타워 N 무선청소기 | https://naver.me/GT4BVP35 |
| 신일 스퀘어 서라운드 하이라이트 전기히터 | https://naver.me/FjmA8iEa |
| 드리미 L40s Pro Ultra 로봇청소기 (링크프라이스) | https://lpweb.kr/click.php?m=gmarket&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitem.gmarket.co.kr%2FItem%3Fgoodscode%3D4408014464 |
| 듀플렉스 제습기 11L D11 | https://naver.me/GDQhnmRq |
| 쿠쿠 인스퓨어 EASY 필터 비데 CBT-G1032MW (링크프라이스) | https://lpweb.kr/click.php?m=lotteon&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.lotteon.com%2Fp%2Fproduct%2FLO1534661729 |
| 뜨숨 1인용 전기매트 싱글 차콜 | https://naver.me/GXFZLyyi |
| 하임셰프 70L 8인용 UV+열풍 식기건조기 HTD-3500 | https://naver.me/GlRduWQd |
| 브루네 B125 자연기화식 가습기 11L (링크프라이스) | https://lpweb.kr/click.php?m=woori&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.lotteimall.com%2Fgoods%2FviewGoodsDetail.lotte%3Fgoods_no%3D12924822 |
| 휴롬 착즙기 H410 | https://naver.me/xcgDbfxv |
| 키친아트 줄리엣 세라믹 냄비 3종세트 (링크프라이스) | https://lpweb.kr/click.php?m=nsseshop&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fm.nsmall.com%2Fgoods%2F35804001 |
| 보아르 에이블 듀얼 오븐 에어프라이어 23L | https://naver.me/Gwf13q9r |
| 락앤락 바로한끼 도자기 밥용기 250ml 4P | https://naver.me/GNJ1nzLZ |
| 마더슬립 3단 접이식 매트리스 퀸 (링크프라이스) | https://lpweb.kr/click.php?m=gongyoung&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.gongyoungshop.kr%2Fgoods%2FselectGoodsDetail.do%3FprdId%3D11931184 |
| 쿠쿠 본사직영 20L 전자레인지 CMW-A201DW (링크프라이스) | https://lpweb.kr/click.php?m=auction&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitempage3.auction.co.kr%2FDetailView.aspx%3Fitemno%3DD235174570 |
| 식스비 듀얼케어 음파전동칫솔 | https://naver.me/GDQM5CxR |
| 대상웰라이프 루테인 지아잔틴 3박스 (링크프라이스) | https://lpweb.kr/click.php?m=dswellife&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.wellife.co.kr%2Fproducts%2Fview%2FG2001000523 |
| [정보·비교] 가습기 3종 비교 (듀플렉스 초음파) | https://naver.me/5t7wdmsJ |
| 알콘 데일리스 토탈 원 (링크프라이스 · 렌즈뱅크) | https://lpweb.kr/click.php?m=lensbank&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Frd.lensbank.com%2Fproduct%2Fc1t%2F |
| 필립스 1200시리즈 라떼클래식 EP1220/19 (네이버플러스 스토어 필립스생활가전코리아) | https://naver.me/IDksrXih |
| 미닉스 무설치 식기세척기 PRO (네이버플러스 스토어 미닉스 브랜드스토어) | https://naver.me/5MvRqgCf |
| 비쎌 슬림 스팀청소기 BA-BS2233S (링크프라이스 · 롯데ON) | https://lpweb.kr/click.php?m=lotteon&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.lotteon.com%2Fp%2Fproduct%2FLO2550664671%3FsitmNo%3DLO2550664671_2550664672 |
| [정보·비교] 전기히터 vs 탄소매트 (신일 히터) | https://naver.me/FjmA8iEa |
| [정보·비교] 전기히터 vs 탄소매트 (뜨숨 탄소매트) | https://naver.me/GXFZLyyi |
| 에코센스 히트락 올트라이탄 밀폐용기 14개 세트 (링크프라이스 · 신세계라이브쇼핑) | https://lpweb.kr/click.php?m=ssglive&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fm.shinsegaetvshopping.com%2Fdisplay%2Fdetail%2F1004694425 |
| 홈앤미 4단 빨래건조대 + 건조망 | https://naver.me/GIIaisT9 |
| 더플레오 코지 니트극세사 베딩세트 SK (링크프라이스 · 신세계라이브쇼핑) | https://lpweb.kr/click.php?m=ssglive&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fm.shinsegaetvshopping.com%2Fdisplay%2Fdetail%2F20069130 |
| LG전자 디오스 3구 인덕션 빌트인 BEI3QRBLE (링크프라이스 · 롯데하이마트) | https://lpweb.kr/click.php?m=himart&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.e-himart.co.kr%2Fapp%2Fgoods%2FgoodsDetail%3FgoodsNo%3D0050875238 |
| [정보·비교] 전자동 vs 캡슐 커피머신 (필립스 전자동) | https://naver.me/IDksrXih |
| [정보·비교] 전자동 vs 캡슐 커피머신 (네스프레소 버츄오 팝 · 링크프라이스 · G마켓) | https://lpweb.kr/click.php?m=gmarket&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitem.gmarket.co.kr%2FItem%3Fgoodscode%3D2853539348 |
| 캘리코튼 산타바버라 호텔 수건 40수 수피마 10장 세트 | https://naver.me/xnORNPOz |
| LG전자 26년형 5벌 스타일러 SC5MSR41S (링크프라이스 · 롯데하이마트) | https://lpweb.kr/click.php?m=himart&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.e-himart.co.kr%2Fapp%2Fgoods%2FgoodsDetail%3FgoodsNo%3D0061651056 |
| 프롬비 따뜻샤워 고효율 PTC 욕실온풍기 FF254H (링크프라이스 · G마켓) | https://lpweb.kr/click.php?m=gmarket&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitem.gmarket.co.kr%2FItem%3Fgoodscode%3D4214111551 |
| [PC·IT·AI] 인텔 N150 vs N100 미니PC — MSI Cubi NUC TWG N150 WiFi 8GB·256GB (링크프라이스 · G마켓) | https://lpweb.kr/click.php?m=gmarket&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fitem.gmarket.co.kr%2FItem%3Fgoodscode%3D4825102864 |
| 쿠쿠 인스퓨어 헤리티지 28평형 공기청정기 AC-28AHNL20FNW (쿠쿠 공식 브랜드스토어) | https://naver.me/5imvLXe2 |
| 코모도 리빙박스 수납 정리함 S 28L (이안리빙 · 네이버플러스 스토어) | https://naver.me/Ghw6dDWr |
| 뷰하우스 방한 암막커튼 (링크프라이스 · 11번가 VIEWHOUSE) | https://lpweb.kr/click.php?m=11st&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.11st.co.kr%2Fproducts%2F6391806341 |
| [정보·비교] 가열식 가습기 구연산 세척법 (조지루시 가열식 · 링크프라이스 · 현대Hmall) | https://lpweb.kr/click.php?m=hmall&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.hmall.com%2Fmd%2Fpda%2FitemPtc%3FslitmCd%3D2240140847 |
| [정보·비교] 가열식 가습기 구연산 세척법 (듀플렉스 초음파 3.5L) | https://naver.me/5t7wdmsJ |
| 삼성 그랑데 드럼세탁기 WF21T6000KW 21kg (링크프라이스 · 롯데하이마트) | https://lpweb.kr/click.php?m=himart&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.e-himart.co.kr%2Fapp%2Fgoods%2FgoodsDetail%3FgoodsNo%3D0017496930 |

| 매직퓨어 싱크대 정수기 (링크프라이스 · 롯데홈쇼핑) | https://lpweb.kr/click.php?m=woori&a=A100712587&l=9999&l_cd1=3&l_cd2=0&tu=https%3A%2F%2Fwww.lotteimall.com%2Fgoods%2FviewGoodsDetail.lotte%3Fgoods_no%3D12903464 |

## 올리는 법

`site/` 폴더를 통째로 올리면 됩니다. (HTML 엔트리는 `index.html`)
현재 GitHub Pages `https://business1968k.github.io/soon-living-pick/`에 배포되어 있습니다.

로컬 미리보기: `site/`에서 `python3 -m http.server 8000` 실행 후 http://localhost:8000 접속.
(파일을 더블클릭해 `file://`로 열면 브라우저가 웹폰트를 막아 시스템 폰트로 보입니다. 동작은 똑같습니다.)
