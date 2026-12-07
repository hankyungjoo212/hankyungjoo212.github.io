// 1) 스크롤하면 .reveal 요소가 부드럽게 나타나게 합니다.
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// 2) WORKS 페이지의 분류 버튼(필터)
const buttons = document.querySelectorAll('.filter-btn');
buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
    document.querySelectorAll('.cards [data-category]').forEach((card) => {
      const show = f === 'all' || card.dataset.category.split(' ').includes(f);
      card.classList.toggle('is-hidden', !show);
    });
  });
});

// 3) 푸터의 연도 자동 표시
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

// 4) 작은 썸네일(.spot.pop)을 누르면 사이트 안 팝업에서 영상 재생
const modal = document.querySelector('.player-modal');
if (modal) {
  const frame = modal.querySelector('iframe');
  const alt = modal.querySelector('.alt');
  document.querySelectorAll('.spot.pop').forEach((btn) => {
    btn.addEventListener('click', () => {
      modal.className = 'player-modal ' + (btn.dataset.shape || '');
      frame.src = btn.dataset.embed;
      frame.title = btn.getAttribute('aria-label') || '영상';
      alt.href = btn.dataset.url;
      modal.showModal();
    });
  });
  const close = () => modal.close();
  modal.querySelector('.close').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });   // 바깥 클릭하면 닫기
  modal.addEventListener('close', () => { frame.src = ''; });                    // 닫으면 영상 정지
}

// 5) 프로젝트 페이지: 키보드 ← → 로도 이전/다음 프로젝트 이동
document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]')) return;
  if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  const link = e.key === 'ArrowLeft' ? document.querySelector('.side-nav.prev')
             : e.key === 'ArrowRight' ? document.querySelector('.side-nav.next') : null;
  if (link) location.href = link.href;
});
