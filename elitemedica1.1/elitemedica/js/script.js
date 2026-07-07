document.addEventListener('DOMContentLoaded', () => {

  /* Año dinámico en el footer */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Menú móvil */
  const burger = document.getElementById('burger');
  const mainNav = document.getElementById('mainNav');
  if (burger && mainNav) {
    burger.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mainNav.classList.remove('is-open'));
    });
  }

  /* Filtro de catálogo por especialidad */
  const chips = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('.product-card');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      const filter = chip.dataset.filter;
      cards.forEach(card => {
        const cats = card.dataset.cat || '';
        const show = filter === 'all' || cats.split(' ').includes(filter);
        card.style.display = show ? '' : 'none';
      });
    });
  });

  /* Formulario de contacto (demo sin backend) */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = '¡Gracias! Recibimos tu solicitud, un asesor te contactará pronto.';
      form.reset();
    });
  }

});
