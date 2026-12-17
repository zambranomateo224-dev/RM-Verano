const page = document.body.dataset.page || 'inicio';


const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
links.addEventListener('click', event => {
  if (event.target.closest('a')) {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// Filtros accesibles y funcionales para la grilla de productos.
if (page === 'coleccion') {
  const buttons = [...document.querySelectorAll('.filter-btn')];
  const cards = [...document.querySelectorAll('.product-card')];
  const status = document.querySelector('#filter-status');
  buttons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let visible = 0;
    buttons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    cards.forEach(card => {
      const show = filter === 'todos' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    status.textContent = `Mostrando ${visible} ${visible === 1 ? 'producto' : 'productos'}.`;
  }));
}

// Truco de marca: generador aleatorio de looks con productos reales de RM Verano.
if (page === 'coleccion') {
  const looks = [
    { title: 'Look fresco para el día', detail: 'Camisa de lino + Short terracota. Una combinación ligera para pasear o salir con amigos.', targets: ['camisa-lino','short-terracota'] },
    { title: 'Look casual y relajado', detail: 'Camiseta salvia + Short terracota. Tonos naturales para un plan sin complicaciones.', targets: ['camiseta-salvia','short-terracota'] },
    { title: 'Look natural y versátil', detail: 'Camisa de lino + Camiseta salvia. Combina texturas y tonos suaves para un estilo sencillo.', targets: ['camisa-lino','camiseta-salvia'] }
  ];
  const generateButton = document.querySelector('#generate-look');
  const result = document.querySelector('#look-result');
  let lastLook = null;
  if (generateButton && result) {
    generateButton.addEventListener('click', () => {
      const candidates = looks.filter(look => look !== lastLook);
      const choice = candidates[Math.floor(Math.random() * candidates.length)];
      lastLook = choice;
      result.innerHTML = `<strong>${choice.title}</strong><span>${choice.detail}</span>${choice.targets.map(id => `<a href="#${id}" data-product-link>Ver ${document.getElementById(id).querySelector("h2").textContent.toLowerCase()}</a>`).join(" · ")}`;
    });
    result.addEventListener('click', event => {
      if (event.target.closest('[data-product-link]')) {
        document.querySelector('.filter-btn[data-filter="todos"]').click();
      }
    });

  }
}
