/* LC Veículos — interações do site */
(function () {
  'use strict';

  /* ===== Configuração =====
     Altere aqui o WhatsApp e os carros em destaque. */
  const WHATSAPP = '5516997818007';

  const ESTOQUE = [
    {
      marca: 'Chevrolet',
      modelo: 'Montana LS 1.4 Econoflex',
      ano: 2013,
      km: 131455,
      preco: 38900,
      img: 'assets/img/montana-ls-2013',
      itens: ['Ar-condicionado', 'Direção hidráulica', 'Protetor de caçamba'],
      tag: 'Picape'
    },
    {
      marca: 'Renault',
      modelo: 'Sandero Stepway 1.6 SCe',
      ano: 2019,
      km: 82189,
      preco: 53900,
      img: 'assets/img/sandero-stepway-2019',
      itens: ['Ar-condicionado', 'Direção eletro-hidráulica', 'Vidros e retrovisores elétricos'],
      tag: 'Hatch'
    }
  ];

  const fmt = new Intl.NumberFormat('pt-BR');
  const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

  document.documentElement.classList.remove('no-js');

  /* ===== Links de WhatsApp ===== */
  function bindWhatsApp(root) {
    root.querySelectorAll('[data-wa]').forEach((a) => {
      a.href = waLink(a.dataset.wa);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  /* ===== Cards de veículos ===== */
  const grid = document.getElementById('cars-grid');
  if (grid) {
    const cards = ESTOQUE.map((c) => `
      <article class="car reveal">
        <div class="car__media">
          <picture>
            <source srcset="${c.img}.webp" type="image/webp">
            <img src="${c.img}.jpg" alt="${c.marca} ${c.modelo} ${c.ano}" width="1024" height="600" loading="lazy">
          </picture>
          ${c.tag ? `<span class="car__tag">${c.tag}</span>` : ''}
        </div>
        <div class="car__body">
          <div>
            <p class="car__brand">${c.marca}</p>
            <h3 class="car__name">${c.modelo}</h3>
          </div>
          <div class="car__meta">
            <span><svg class="i" aria-hidden="true"><use href="#i-calendar"/></svg>${c.ano}</span>
            <span><svg class="i" aria-hidden="true"><use href="#i-gauge"/></svg>${fmt.format(c.km)} km</span>
          </div>
          <ul class="car__feats">${c.itens.map((i) => `<li>${i}</li>`).join('')}</ul>
          <div class="car__foot">
            <p class="car__price"><small>R$</small>${fmt.format(c.preco)}</p>
            <a class="btn btn--primary" href="#" data-wa="Olá! Tenho interesse no ${c.marca} ${c.modelo} ${c.ano} que vi no site.">Tenho interesse</a>
          </div>
        </div>
      </article>`).join('');

    grid.innerHTML = cards + `
      <article class="car car--cta reveal">
        <h3>Não achou o seu?</h3>
        <p>Nosso estoque muda toda semana. Conte o que você procura que a gente encontra para você.</p>
        <a class="btn btn--light" href="#" data-wa="Olá! Estou procurando um carro e gostaria de ver o estoque completo.">
          <svg class="i" aria-hidden="true"><use href="#i-whatsapp"/></svg>
          Ver estoque completo
        </a>
      </article>`;
  }

  bindWhatsApp(document);

  /* ===== Header ===== */
  const header = document.querySelector('.header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ===== Menu mobile ===== */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('menu');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ===== Link ativo no menu ===== */
  const links = [...document.querySelectorAll('.nav ul a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));

    /* ===== Animação de entrada ===== */
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
  }

  /* ===== Aberto agora? (horário de Brasília) ===== */
  const openEl = document.getElementById('open-now');
  if (openEl) {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      const get = (t) => parts.find((p) => p.type === t).value;
      const day = get('weekday');
      const mins = Number(get('hour')) * 60 + Number(get('minute'));
      let open = false;
      if (['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day)) open = mins >= 540 && mins < 1080;
      else if (day === 'Sat') open = mins >= 540 && mins < 780;
      openEl.textContent = open ? 'Aberto agora' : 'Fechado agora · fale com a gente pelo WhatsApp';
      openEl.classList.add(open ? 'is-open' : 'is-closed');
      openEl.hidden = false;
    } catch (e) { /* sem suporte a fuso horário */ }
  }

  /* ===== Ano no rodapé ===== */
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
