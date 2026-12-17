

const A = '/imagenes/';
const nav = [
  ['Inicio', '/index.html', 'inicio'],
  ['Colección', '/coleccion.html', 'coleccion'],
  ['Nosotros', '/nosotros.html', 'nosotros'],
  ['Inspiración', '/inspiracion.html', 'inspiracion'],
  ['Contacto', '/contacto.html', 'contacto']
];
const page = document.body.dataset.page || 'inicio';

const header = `
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  <header class="site-header">
    <div class="wrap nav">
      <a class="brand" href="/index.html" aria-label="RM Verano, ir al inicio"><img src="/logo-rm.svg" alt="RM Verano"></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav">Menú</button>
      <nav class="links" id="main-nav" aria-label="Navegación principal">
        ${nav.map(([name, url, key]) => `<a href="${url}" ${page === key ? 'aria-current="page"' : ''}>${name}</a>`).join('')}
      </nav>
    </div>
  </header>`;

const footer = `
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <a href="/index.html" aria-label="RM Verano, inicio"><img src="/logo-rm.svg" alt="RM Verano"></a>
      <p>© 2026 RM Verano. Viste tu momento. · Ecuador</p>
      <div class="footer-links">
        <a href="/coleccion.html">Colección</a><a href="/nosotros.html">Nosotros</a><a href="/contacto.html">Contacto</a>
      </div>
    </div>
    <div class="wrap legal-links">
      <details><summary>Privacidad</summary><p>Este sitio es un proyecto académico de una marca ficticia. No recopila ni almacena datos personales mediante formularios.</p></details>
      <details><summary>Términos</summary><p>Las imágenes, productos y canales se presentan con fines demostrativos y académicos. La información no representa una tienda con ventas activas.</p></details>
    </div>
  </footer>`;

const cta = (title = 'Encuentra tus esenciales de verano.') => `
  <section class="section"><div class="wrap cta reveal"><div><span class="eyebrow">RM VERANO · VISTE TU MOMENTO</span><h2>${title}</h2></div><a class="btn" href="/coleccion.html">Explora la colección</a></div></section>`;

const pages = {
  inicio: `
    <main id="contenido">
      <section class="hero"><div class="wrap hero-grid"><div class="reveal"><span class="eyebrow">NUEVA TEMPORADA · RM VERANO</span><h1>Viste tu momento.</h1><p>Prendas frescas, tonos naturales y básicos versátiles para acompañarte cuando sale el sol. Descubre una colección pensada para moverte con comodidad y expresar tu estilo.</p><div class="actions"><a class="btn" href="/coleccion.html">Ver colección</a><a class="btn secondary" href="/nosotros.html">Conoce RM</a></div></div><img class="hero-img" src="${A}hero-verano.jpg" alt="Look de verano con camisa clara y shorts terracota junto a la costa"></div></section>
      <section class="section white"><div class="wrap feature reveal"><img src="${A}coleccion-verano.jpg" alt="Prendas y accesorios de la colección RM Verano"><div><span class="eyebrow">ESENCIA DE TEMPORADA</span><h2>Verano en tonos naturales</h2><p class="copy">Camisa de lino, camiseta ligera y shorts relajados: combina tus esenciales a tu manera.</p><a class="btn" href="/coleccion.html">Ver colección</a></div></div></section>
      <section class="section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">BÁSICOS PARA COMBINAR</span><h2>Tu verano, a tu estilo.</h2></div><p>Prendas casuales para crear combinaciones sencillas y acompañar cada plan.</p></div><div class="category-grid"><article class="category-card reveal"><img src="${A}camisa-lino.jpg" alt="Camisa de lino en tono claro"><h3>Texturas ligeras</h3><p>Frescura para tus días de sol.</p></article><article class="category-card reveal"><img src="${A}camiseta-salvia.jpg" alt="Camiseta color salvia"><h3>Tonos naturales</h3><p>Colores fáciles de combinar.</p></article><article class="category-card reveal"><img src="${A}short-terracota.jpg" alt="Short color terracota"><h3>Comodidad diaria</h3><p>Libertad para moverte a tu manera.</p></article></div></div></section>
      ${cta('Haz espacio para nuevos momentos.')}
    </main>`,

  coleccion: `
    <main id="contenido">
      <section class="wrap page-hero"><span class="eyebrow">COLECCIÓN RM VERANO</span><h1>Lo esencial para días de sol.</h1><p>Una selección de prendas casuales para combinar sin complicarte. Elige tus básicos y crea looks que se sientan tuyos.</p></section>
      <section class="section"><div class="wrap">
        <div class="filter-bar" role="group" aria-label="Filtrar productos por categoría"><span class="filter-label">Explora por categoría</span><button class="filter-btn active" type="button" data-filter="todos" aria-pressed="true">Todos</button><button class="filter-btn" type="button" data-filter="camisas" aria-pressed="false">Camisas</button><button class="filter-btn" type="button" data-filter="basicos" aria-pressed="false">Básicos</button><button class="filter-btn" type="button" data-filter="shorts" aria-pressed="false">Shorts</button></div>
        <p class="filter-status" id="filter-status" aria-live="polite">Mostrando 3 productos.</p>
        <div class="product-grid" id="product-grid">
          <article class="product-card reveal" data-category="camisas" id="camisa-lino"><img src="${A}camisa-lino.jpg" alt="Camisa de lino clara de la colección RM Verano"><div class="product-info"><span class="eyebrow">BÁSICO LIGERO · CAMISAS</span><h2>Camisa de lino</h2><p>Ligera y fácil de combinar.</p><a class="btn secondary" href="#camisa-lino">Ver detalles</a></div></article>
          <article class="product-card reveal" data-category="basicos" id="camiseta-salvia"><img src="${A}camiseta-salvia.jpg" alt="Camiseta color salvia de la colección RM Verano"><div class="product-info"><span class="eyebrow">ESENCIAL DIARIO · BÁSICOS</span><h2>Camiseta salvia</h2><p>Un básico suave para todos los días.</p><a class="btn secondary" href="#camiseta-salvia">Ver detalles</a></div></article>
          <article class="product-card reveal" data-category="shorts" id="short-terracota"><img src="${A}short-terracota.jpg" alt="Short relajado color terracota de la colección RM Verano"><div class="product-info"><span class="eyebrow">CORTE RELAJADO · SHORTS</span><h2>Short terracota</h2><p>Corte relajado para moverte con libertad.</p><a class="btn secondary" href="#short-terracota">Ver detalles</a></div></article>
        </div>
        <section class="look-mixer" aria-labelledby="look-mixer-title">
          <div><span class="eyebrow">EL TRUCO RM · COMBINA SIN COMPLICARTE</span><h2 id="look-mixer-title">Arma tu look de verano</h2><p>¿No sabes qué ponerte? Deja que RM Verano te proponga una combinación con las prendas de la colección.</p></div>
          <div class="look-result" id="look-result" aria-live="polite"><strong>Tu próxima combinación te espera.</strong><span>Presiona el botón para descubrir un look.</span></div>
          <button class="btn" id="generate-look" type="button">Sorpréndeme con un look</button>
        </section>
        <div class="actions"><a class="btn secondary" href="/index.html">Volver al inicio</a></div>
      </div></section>
      <section class="section white"><div class="wrap newsletter feature reveal"><div><span class="eyebrow">NEWSLETTER · NOVEDADES</span><h2>El verano tiene muchas formas.</h2><p class="copy">Descubre ideas para combinar tus básicos y encuentra inspiración para tus próximos planes. Para este proyecto académico, las novedades se consultan directamente por correo.</p><a class="btn" href="/contacto.html">Consultar novedades</a></div><img src="${A}coleccion-verano.jpg" alt="Selección de prendas de verano RM Verano"></div></section>
    </main>`,

  nosotros: `
    <main id="contenido">
      <section class="wrap page-hero"><span class="eyebrow">SOBRE RM VERANO</span><h1>Diseñamos para vivir el momento.</h1><p>RM Verano nace de una idea simple: vestir cómodo también puede sentirse especial. Apostamos por siluetas relajadas, tonos inspirados en la tierra y prendas que acompañan planes cotidianos.</p></section>
      <section class="section"><div class="wrap split reveal"><img src="${A}coleccion-verano.jpg" alt="Detalle de prendas y texturas de la colección RM Verano"><div><span class="eyebrow">NUESTRA HISTORIA</span><h2>Lo simple también tiene estilo.</h2><p class="copy">Creemos en los básicos que se adaptan a distintos momentos. Por eso, nuestra propuesta reúne prendas versátiles, colores naturales y una estética relajada que invita a disfrutar cada día.</p></div></div></section>
      <section class="section white"><div class="wrap"><div class="section-head"><div><span class="eyebrow">LO QUE NOS MUEVE</span><h2>Nuestros valores</h2></div></div><div class="value-grid"><article class="value-card reveal"><h3>Comodidad</h3><p class="copy">Prendas para moverte con libertad.</p></article><article class="value-card reveal"><h3>Versatilidad</h3><p class="copy">Básicos que combinan entre sí.</p></article><article class="value-card reveal"><h3>Expresión</h3><p class="copy">Tu estilo, tus planes, tu momento.</p></article></div></div></section>
      <section class="section"><div class="wrap feature reveal"><div><span class="eyebrow">MATERIALES Y CUIDADO</span><h2>Cuida tus básicos.</h2><p class="copy">Sigue las instrucciones de cuidado indicadas para cada prenda y guárdalas limpias y secas para acompañarte por más tiempo.</p><a class="btn" href="/coleccion.html">Explora la colección</a></div><img src="${A}camisa-lino.jpg" alt="Detalle de una prenda ligera de la colección RM Verano"></div></section>
    </main>`,

  inspiracion: `
    <main id="contenido">
      <section class="wrap page-hero"><span class="eyebrow">DIARIO DE VERANO</span><h1>Ideas que siguen al sol.</h1><p>Encuentra combinaciones sencillas para paseos, tardes con amigos y escapadas de fin de semana.</p></section>
      <section class="section"><div class="wrap"><div class="article-grid"><article class="article-card reveal"><img src="${A}hero-verano.jpg" alt="Propuesta de look casual para un día de verano"><div class="article-info"><span class="eyebrow">LOOKS</span><h2>Un look, tres planes</h2><p>Combina una camisa ligera con shorts y cambia los accesorios según la ocasión.</p></div></article><article class="article-card reveal"><img src="${A}coleccion-verano.jpg" alt="Paleta de prendas en tonos naturales"><div class="article-info"><span class="eyebrow">COLOR</span><h2>Tonos que conectan</h2><p>Marfil, salvia y terracota forman una paleta natural fácil de llevar.</p></div></article><article class="article-card reveal"><img src="${A}camisa-lino.jpg" alt="Detalle de una camisa clara"><div class="article-info"><span class="eyebrow">CUIDADO</span><h2>Cuida tus básicos</h2><p>Sigue las instrucciones de cada prenda y guarda las telas limpias y secas.</p></div></article></div></div></section>
      <section class="section white"><div class="wrap"><div class="section-head"><div><span class="eyebrow">INSPIRACIÓN VISUAL</span><h2>Texturas, tonos y momentos.</h2></div></div><div class="category-grid gallery-grid"><img src="${A}hero-verano.jpg" alt="Estilo de verano junto a la costa"><img src="${A}coleccion-verano.jpg" alt="Composición de prendas de verano"><img src="${A}short-terracota.jpg" alt="Prenda terracota de la colección"></div><div class="actions"><a class="btn" href="/coleccion.html">Descubre la colección</a></div></div></section>
    </main>`,

  contacto: `
    <main id="contenido">
      <section class="wrap page-hero"><span class="eyebrow">ESTAMOS PARA AYUDARTE</span><h1>Hablemos de tu próximo look.</h1><p>¿Tienes dudas sobre la colección o quieres conocer novedades? Escríbenos por nuestros canales y te ayudaremos.</p></section>
      <section class="section"><div class="wrap"><div class="contact-grid"><article class="contact-item reveal"><span class="eyebrow">CORREO</span><h2>Escríbenos</h2><a href="mailto:hola@rmverano.example">hola@rmverano.example</a></article><article class="contact-item reveal"><span class="eyebrow">INSTAGRAM</span><h2>Síguenos</h2><a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">Visitar Instagram ↗</a></article><article class="contact-item reveal"><span class="eyebrow">TIKTOK</span><h2>Descubre más</h2><a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer">Visitar TikTok ↗</a></article></div><p class="note">Correo y redes demostrativos para esta marca ficticia.</p><p class="location-note"><strong>Ubicación general:</strong> Ecuador.</p></div></section>
      <section class="section white"><div class="wrap feature reveal"><div><span class="eyebrow">RM VERANO</span><h2>Viste tu momento.</h2><p class="copy">Una propuesta fresca, natural y contemporánea para acompañar tus días de sol.</p><a class="btn" href="/coleccion.html">Ver colección</a></div><img src="${A}hero-verano.jpg" alt="Imagen editorial de la colección RM Verano"></div></section>
    </main>`
};

document.querySelector('#app').innerHTML = header + (pages[page] || pages.inicio) + footer;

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
    { title: 'Look fresco para el día', detail: 'Camisa de lino + Short terracota. Una combinación ligera para pasear o salir con amigos.', target: '#camisa-lino' },
    { title: 'Look casual y relajado', detail: 'Camiseta salvia + Short terracota. Tonos naturales para un plan sin complicaciones.', target: '#camiseta-salvia' },
    { title: 'Look natural y versátil', detail: 'Camisa de lino + Camiseta salvia. Combina texturas y tonos suaves para un estilo sencillo.', target: '#short-terracota' }
  ];
  const generateButton = document.querySelector('#generate-look');
  const result = document.querySelector('#look-result');
  if (generateButton && result) {
    generateButton.addEventListener('click', () => {
      const choice = looks[Math.floor(Math.random() * looks.length)];
      result.innerHTML = `<strong>${choice.title}</strong><span>${choice.detail}</span><a href="${choice.target}">Ver prendas de la combinación</a>`;
    });
  }
}
