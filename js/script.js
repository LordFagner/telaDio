document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.carousel');
  const nextBtn  = document.querySelector('.next-btn');
  const prevBtn  = document.querySelector('.prev-btn');

  if (!carousel || !nextBtn || !prevBtn) {
    console.warn('Elementos do carrossel não encontrados.');
    return;
  }

  // Calcula o passo exato de um card (inclui gap/margens)
  function getStep() {
    const c = carousel;
    if (c.children.length < 2) return c.clientWidth; // fallback
    const a = c.children[0];
    const b = c.children[1];
    return b.offsetLeft - a.offsetLeft; // distância de um card ao próximo
  }

  function updateButtons() {
    const maxScroll = carousel.scrollWidth - carousel.clientWidth - 1; // tolerância
    prevBtn.disabled = carousel.scrollLeft <= 0;
    nextBtn.disabled = carousel.scrollLeft >= maxScroll;
  }

  nextBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: getStep(), behavior: 'smooth' });
  });

  prevBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: -getStep(), behavior: 'smooth' });
  });

  carousel.addEventListener('scroll', updateButtons);
  window.addEventListener('resize', updateButtons);

  // Inicializa estado
  updateButtons();
});