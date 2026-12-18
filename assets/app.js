/* 쑨의 리빙픽 — 카테고리 필터 · 정렬 · 상세 모달 */
(function () {
  var grid = document.getElementById('grid');
  var resultCount = document.getElementById('resultCount');
  if (!grid || !resultCount) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var sortBtns = Array.prototype.slice.call(document.querySelectorAll('[data-sort]'));

  var state = { filter: 'all', sort: 'pick' };

  function matches(card) {
    return state.filter === 'all' || card.dataset.category === state.filter;
  }

  // 추천순: 평점 × ln(리뷰 수). 리뷰가 많을수록 가중치를 주되 평점이 낮으면 밀린다.
  // 할인율순: data-discount 내림차순.
  function compare(a, b) {
    if (state.sort === 'discount') {
      return Number(b.dataset.discount) - Number(a.dataset.discount);
    }
    return Number(b.dataset.score) - Number(a.dataset.score);
  }

  function apply(animate) {
    var ordered = cards.slice().sort(compare);
    var shown = 0;

    ordered.forEach(function (card) {
      var visible = matches(card);
      card.hidden = !visible;
      if (visible) {
        shown += 1;
        if (animate) {
          card.style.setProperty('--d', (shown * 45) + 'ms');
          card.classList.remove('is-in');
          void card.offsetWidth; // 애니메이션 재시작
          card.classList.add('is-in');
        }
      }
    });

    ordered.forEach(function (card) {
      grid.appendChild(card);
    });

    resultCount.textContent = shown + '개 상품';
  }

  function setPressed(buttons, activeBtn) {
    buttons.forEach(function (btn) {
      var active = btn === activeBtn;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.filter = btn.dataset.filter;
      setPressed(filterBtns, btn);
      apply(true);
    });
  });

  sortBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.sort = btn.dataset.sort;
      setPressed(sortBtns, btn);
      apply(true);
    });
  });

  apply(false);

  /* ---------- 상세 모달 ---------- */

  var modal = document.getElementById('detailModal');
  var modalBody = document.getElementById('modalBody');
  if (!modal || !modalBody) return;

  var modalDialog = modal.querySelector('.modal-dialog');
  var lastTrigger = null;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function openModal(card, trigger) {
    lastTrigger = trigger || null;

    var img = card.querySelector('.card-media img');
    var cat = card.querySelector('.cat-tag');
    var title = card.querySelector('.card-title');
    var meta = card.querySelector('.meta');
    var point = card.querySelector('.point');
    var priceBlock = card.querySelector('.price-block');
    var buy = card.querySelector('.btn-buy');
    var template = card.querySelector('template.card-detail');
    var detail = template ? template.content.cloneNode(true) : null;

    modalBody.innerHTML = '';

    // 헤더: 썸네일 + 카테고리 + 제품명 + 평점·리뷰
    var head = el('div', 'modal-head');
    var thumb = el('div', 'modal-thumb');
    var thumbImg = document.createElement('img');
    thumbImg.src = img.getAttribute('src');
    thumbImg.alt = img.alt;
    thumb.appendChild(thumbImg);
    head.appendChild(thumb);

    var info = el('div', 'modal-info');
    info.appendChild(el('span', 'modal-cat', cat.textContent.trim()));
    var titleEl = el('h2', 'modal-title');
    titleEl.id = 'modalTitle';
    titleEl.innerHTML = title.innerHTML;
    info.appendChild(titleEl);
    var metaEl = meta.cloneNode(true);
    metaEl.classList.add('modal-meta');
    info.appendChild(metaEl);
    head.appendChild(info);
    modalBody.appendChild(head);

    // ① 한 줄 공감 포인트
    var sPoint = el('section', 'modal-section');
    sPoint.appendChild(el('p', 'modal-eyebrow', '한 줄 공감 포인트'));
    sPoint.appendChild(el('p', 'modal-point', point.textContent.trim()));
    modalBody.appendChild(sPoint);

    // ② 핵심 장점 3가지
    var sPoints = el('section', 'modal-section');
    sPoints.appendChild(el('p', 'modal-eyebrow', '핵심 장점 3가지'));
    if (detail) {
      var list = detail.querySelector('.detail-points');
      if (list) sPoints.appendChild(list);
    }
    modalBody.appendChild(sPoints);

    // ③ 솔직 체크 1가지
    var sHonest = el('section', 'modal-section');
    var honestHead = el('p', 'modal-eyebrow modal-eyebrow-honest');
    honestHead.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 2.8 19.5h18.4z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r=".9" fill="currentColor" stroke="none"/></svg>솔직 체크';
    sHonest.appendChild(honestHead);
    if (detail) {
      var honest = detail.querySelector('.detail-honest');
      if (honest) {
        honest.classList.add('detail-honest');
        sHonest.appendChild(honest);
      }
    }
    modalBody.appendChild(sHonest);

    // ④ 오늘 기준 가격·쿠폰 + ⑤ 최저가 보기
    var sBuy = el('section', 'modal-buy');
    sBuy.appendChild(el('p', 'modal-eyebrow', '오늘(12.18) 기준 가격'));

    var priceClone = priceBlock.cloneNode(true);
    priceClone.classList.add('modal-price-block');
    sBuy.appendChild(priceClone);

    if (!priceClone.querySelector('.coupon')) {
      sBuy.appendChild(el('p', 'modal-nocoupon', '현재 별도 쿠폰 없음'));
    }

    if (detail) {
      var ship = detail.querySelector('.detail-ship');
      if (ship) {
        ship.classList.add('modal-ship');
        sBuy.appendChild(ship);
      }
    }

    var cta = document.createElement('a');
    cta.className = 'modal-cta';
    cta.href = buy.href;
    cta.target = '_blank';
    cta.rel = 'noopener';
    cta.appendChild(document.createTextNode('최저가 보기'));
    var arrow = buy.querySelector('svg');
    if (arrow) cta.appendChild(arrow.cloneNode(true));
    sBuy.appendChild(cta);

    sBuy.appendChild(el('p', 'modal-note', '가격·쿠폰은 2026년 12월 18일 확인 기준이며, 실제 판매가와 다를 수 있어요.'));
    modalBody.appendChild(sBuy);

    modal.hidden = false;
    modalDialog.scrollTop = 0;
    modalBody.scrollTop = 0;
    document.body.classList.add('modal-open');
    modalDialog.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    modalBody.innerHTML = '';
    document.body.classList.remove('modal-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  grid.addEventListener('click', function (event) {
    var trigger = event.target.closest('[data-open-detail]');
    if (!trigger) return;
    var card = trigger.closest('.card');
    if (card) openModal(card, trigger);
  });

  modal.addEventListener('click', function (event) {
    if (event.target.closest('[data-modal-close]')) {
      closeModal();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (modal.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }

    if (event.key === 'Tab') {
      var focusable = Array.prototype.slice.call(
        modalDialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter(function (node) { return node.offsetParent !== null; });
      if (!focusable.length) return;

      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      var active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || active === modalDialog || !modalDialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
