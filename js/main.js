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
