// FAQ toggle
document.addEventListener('click', (e) => {
  const toggle = e.target.closest('.faq-toggle');
  if (!toggle) return;
  const item = toggle.closest('.faq-item');
  if (!item) return;
  item.classList.toggle('open');
});

// Categories scroller
(() => {
  const container = document.querySelector('[data-scroll="categories"]');
  if (!container) return;
  const prev = document.querySelector('.carousel-btn.prev');
  const next = document.querySelector('.carousel-btn.next');
  const dots = Array.from(document.querySelectorAll('.carousel-indicators .dot'));

  const updateDots = () => {
    const maxScroll = container.scrollWidth - container.clientWidth;
    const ratio = maxScroll > 0 ? container.scrollLeft / maxScroll : 0;
    const idx = Math.round(ratio * (dots.length - 1));
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  };

  prev?.addEventListener('click', () => {
    container.scrollBy({ left: -container.clientWidth, behavior: 'smooth' });
    setTimeout(updateDots, 300);
  });
  next?.addEventListener('click', () => {
    container.scrollBy({ left: container.clientWidth, behavior: 'smooth' });
    setTimeout(updateDots, 300);
  });
  container.addEventListener('scroll', updateDots, { passive: true });
})();


