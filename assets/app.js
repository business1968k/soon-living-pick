/* 쑨의 리빙픽 — 카테고리 필터 · 정렬 (카드 클릭 시 개별 글 페이지로 이동) */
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

})();
