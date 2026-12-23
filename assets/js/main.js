/* LC Veículos — interações do site */
(function () {
  'use strict';

  /* ===== Configuração =====
     WhatsApp da loja. Os carros ficam em assets/js/estoque-dados.js. */
  const WHATSAPP = '5516997818007';
  const ESTOQUE = Array.isArray(window.LC_ESTOQUE) ? window.LC_ESTOQUE : [];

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
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const nomeCompleto = (c) => [c.marca, c.modelo, c.versao, c.ano].filter(Boolean).join(' ');

  function cardHTML(c) {
    const extras = [
      c.cambio ? `<span><svg class="i" aria-hidden="true"><use href="#i-gear"/></svg>${esc(c.cambio)}</span>` : '',
      c.combustivel ? `<span><svg class="i" aria-hidden="true"><use href="#i-fuel"/></svg>${esc(c.combustivel)}</span>` : ''
    ].join('');
    return `
      <article class="car reveal">
        <div class="car__media">
          <picture>
            <source srcset="${esc(c.img)}.webp" type="image/webp">
            <img src="${esc(c.img)}.jpg" alt="${esc(nomeCompleto(c))}" width="1024" height="600" loading="lazy">
          </picture>
          ${c.tipo ? `<span class="car__tag">${esc(c.tipo)}</span>` : ''}
        </div>
        <div class="car__body">
          <div>
            <p class="car__brand">${esc(c.marca)}</p>
            <h3 class="car__name">${esc(c.modelo)}${c.versao ? ` <span class="car__version">${esc(c.versao)}</span>` : ''}</h3>
          </div>
          <div class="car__meta">
            <span><svg class="i" aria-hidden="true"><use href="#i-calendar"/></svg>${esc(c.ano)}</span>
            <span><svg class="i" aria-hidden="true"><use href="#i-gauge"/></svg>${fmt.format(c.km)} km</span>
            ${extras}
          </div>
          ${c.nota ? `<p class="car__note">${esc(c.nota)}</p>` : ''}
          <ul class="car__feats">${(c.itens || []).map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
          <div class="car__foot">
            <p class="car__price"><small>R$</small>${fmt.format(c.preco)}</p>
            <a class="btn btn--primary" href="#" data-wa="${esc(`Olá! Tenho interesse no ${nomeCompleto(c)} que vi no site.`)}">Tenho interesse</a>
          </div>
        </div>
      </article>`;
  }

  /* Página inicial: carros marcados como destaque + chamada para o estoque */
  const grid = document.getElementById('cars-grid');
  if (grid) {
    const destaques = ESTOQUE.filter((c) => c.destaque).slice(0, 2);
    const total = ESTOQUE.length;
    grid.innerHTML = destaques.map(cardHTML).join('') + `
      <article class="car car--cta reveal">
        <h3>${total > 1 ? `${total} carros no estoque` : 'Veja o estoque'}</h3>
        <p>Filtre por marca, modelo, preço, ano ou quilometragem e encontre o seu.</p>
        <a class="btn btn--light" href="estoque.html">
          Ver estoque completo
          <svg class="i" aria-hidden="true"><use href="#i-arrow"/></svg>
        </a>
      </article>`;
  }

  /* Página Estoque: lista com filtros */
  const stock = document.getElementById('estoque-grid');
  if (stock) {
    const fMarca = document.getElementById('f-marca');
    const fModelo = document.getElementById('f-modelo');
    const fOrdem = document.getElementById('f-ordem');
    const fLimpar = document.getElementById('f-limpar');
    const count = document.getElementById('estoque-count');
    const ptBR = (a, b) => a.localeCompare(b, 'pt-BR');
    const unicos = (lista) => [...new Set(lista)].sort(ptBR);

    const ORDENS = {
      recentes: (a, b) => String(b.publicado || '').localeCompare(String(a.publicado || '')),
      'menor-preco': (a, b) => a.preco - b.preco,
      'maior-preco': (a, b) => b.preco - a.preco,
      'ano-novo': (a, b) => b.ano - a.ano || a.km - b.km,
      'menor-km': (a, b) => a.km - b.km
    };

    const preencher = (sel, valores, primeiro) => {
      sel.innerHTML = `<option value="">${primeiro}</option>` +
        valores.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
    };

    function atualizarModelos() {
      const atual = fModelo.value;
      const base = fMarca.value ? ESTOQUE.filter((c) => c.marca === fMarca.value) : ESTOQUE;
      const modelos = unicos(base.map((c) => c.modelo));
      preencher(fModelo, modelos, 'Todos os modelos');
      fModelo.value = modelos.includes(atual) ? atual : '';
    }

    function render() {
      const lista = ESTOQUE
        .filter((c) => !fMarca.value || c.marca === fMarca.value)
        .filter((c) => !fModelo.value || c.modelo === fModelo.value)
        .slice()
        .sort(ORDENS[fOrdem.value] || ORDENS.recentes);

      const filtrando = Boolean(fMarca.value || fModelo.value);
      fLimpar.hidden = !filtrando && fOrdem.value === 'recentes';
      count.textContent = lista.length === 1 ? '1 carro' : `${lista.length} carros`;

      stock.innerHTML = lista.length ? lista.map(cardHTML).join('') : `
        <div class="stock-empty">
          <p>Nenhum carro com esses filtros agora.</p>
          <button type="button" class="btn btn--ghost" data-limpar>Ver todos os carros</button>
        </div>`;
      bindWhatsApp(stock);
      stock.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));

      const q = new URLSearchParams();
      if (fMarca.value) q.set('marca', fMarca.value);
      if (fModelo.value) q.set('modelo', fModelo.value);
      if (fOrdem.value !== 'recentes') q.set('ordem', fOrdem.value);
      const qs = q.toString();
      try { history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '')); } catch (e) { /* ok */ }
    }

    function limpar() {
      fMarca.value = '';
      fOrdem.value = 'recentes';
      atualizarModelos();
      fModelo.value = '';
      render();
    }

    preencher(fMarca, unicos(ESTOQUE.map((c) => c.marca)), 'Todas as marcas');
    const q = new URLSearchParams(location.search);
    if (q.get('marca') && ESTOQUE.some((c) => c.marca === q.get('marca'))) fMarca.value = q.get('marca');
    atualizarModelos();
    if (q.get('modelo')) fModelo.value = [...fModelo.options].some((o) => o.value === q.get('modelo')) ? q.get('modelo') : '';
    if (q.get('ordem') && ORDENS[q.get('ordem')]) fOrdem.value = q.get('ordem');

    fMarca.addEventListener('change', () => { atualizarModelos(); render(); });
    fModelo.addEventListener('change', render);
    fOrdem.addEventListener('change', render);
    fLimpar.addEventListener('click', limpar);
    stock.addEventListener('click', (e) => { if (e.target.closest('[data-limpar]')) limpar(); });
    render();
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
  const sections = links
    .filter((a) => (a.getAttribute('href') || '').startsWith('#'))
    .map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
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

  /* ===== Aberto agora? (horário de Brasília) =====
     Seg a sex 9h às 18h · Sáb 9h às 13h · Dom fechado */
  const openEls = document.querySelectorAll('[data-open-now]');
  if (openEls.length) {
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
      openEls.forEach((el) => {
        el.textContent = open ? 'Aberto agora' : (el.dataset.openNow || 'Fechado agora');
        el.classList.add(open ? 'is-open' : 'is-closed');
        el.hidden = false;
      });
    } catch (e) { /* sem suporte a fuso horário */ }
  }

  /* ===== Simulador de financiamento =====
     O simulador fica borrado até o cliente informar nome, nascimento e CPF válidos.
     Ao liberar, os dados vão por e-mail para a loja (api/cadastro.php).
     "Enviar Simulação" abre o WhatsApp da loja com os dados e a simulação. */
  const TAXA_MENSAL = 0.0199;              // 1,99% ao mês (taxa de referência da simulação)
  const ENDPOINT_CADASTRO = 'api/cadastro.php'; // e-mail da loja: configure em api/config.php

  const sim = document.getElementById('sim');
  if (sim) {
    const $ = (id) => document.getElementById(id);
    const gate = $('sim-gate');
    const body = $('sim-body');
    const brl = (v) => 'R$ ' + fmt.format(Math.round(v));
    let cliente = null;

    /* --- Validações --- */
    const soDigitos = (s) => s.replace(/\D/g, '');

    function cpfValido(valor) {
      const c = soDigitos(valor);
      if (c.length !== 11 || /^(\d)\1{10}$/.test(c)) return false;
      const dv = (len) => {
        let soma = 0;
        for (let i = 0; i < len; i++) soma += Number(c[i]) * (len + 1 - i);
        const r = (soma * 10) % 11;
        return r === 10 ? 0 : r;
      };
      return dv(9) === Number(c[9]) && dv(10) === Number(c[10]);
    }

    function lerData(valor) {
      const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor);
      if (!m) return null;
      const d = Number(m[1]), mes = Number(m[2]), a = Number(m[3]);
      const dt = new Date(a, mes - 1, d);
      if (dt.getFullYear() !== a || dt.getMonth() !== mes - 1 || dt.getDate() !== d) return null;
      return dt;
    }

    function idade(dt) {
      const hoje = new Date();
      let anos = hoje.getFullYear() - dt.getFullYear();
      const m = hoje.getMonth() - dt.getMonth();
      if (m < 0 || (m === 0 && hoje.getDate() < dt.getDate())) anos--;
      return anos;
    }

    const regras = {
      'sim-nome': (v) => {
        const nome = v.trim().replace(/\s+/g, ' ');
        if (!nome) return 'Informe seu nome completo.';
        if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' .-]+$/.test(nome)) return 'Use apenas letras no nome.';
        const partes = nome.split(' ').filter((p) => p.replace(/[.'-]/g, '').length >= 2);
        if (partes.length < 2) return 'Informe nome e sobrenome.';
        return '';
      },
      'sim-nasc': (v) => {
        if (!v) return 'Informe sua data de nascimento.';
        const dt = lerData(v);
        if (!dt) return 'Data inválida. Use dd/mm/aaaa.';
        const anos = idade(dt);
        if (anos < 18) return 'O financiamento é para maiores de 18 anos.';
        if (anos > 100) return 'Confira o ano de nascimento.';
        return '';
      },
      'sim-cpf': (v) => {
        if (!soDigitos(v)) return 'Informe seu CPF.';
        if (soDigitos(v).length < 11) return 'O CPF tem 11 números.';
        if (!cpfValido(v)) return 'CPF inválido. Confira os números.';
        return '';
      },
      'sim-ok': (v, el) => (el.checked ? '' : 'Marque a autorização para continuar.')
    };

    function checar(id, mostrar) {
      const el = $(id);
      const erro = regras[id](el.value, el);
      if (mostrar) {
        $(id + '-err').textContent = erro;
        el.setAttribute('aria-invalid', erro ? 'true' : 'false');
        if (el.type !== 'checkbox') el.classList.toggle('is-valid', !erro);
      }
      return !erro;
    }

    /* --- Máscaras --- */
    $('sim-cpf').addEventListener('input', (e) => {
      const d = soDigitos(e.target.value).slice(0, 11);
      e.target.value = d
        .replace(/^(\d{3})(\d)/, '$1.$2')
        .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
        .replace(/\.(\d{3})(\d{1,2})$/, '.$1-$2');
    });
    $('sim-nasc').addEventListener('input', (e) => {
      const d = soDigitos(e.target.value).slice(0, 8);
      e.target.value = d.replace(/^(\d{2})(\d)/, '$1/$2').replace(/^(\d{2})\/(\d{2})(\d)/, '$1/$2/$3');
    });

    Object.keys(regras).forEach((id) => {
      const el = $(id);
      el.addEventListener('blur', () => { if (el.value || el.type === 'checkbox') checar(id, true); });
      el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => {
        if (el.getAttribute('aria-invalid') === 'true') checar(id, true);
      });
    });

    /* --- Liberar --- */
    function setBloqueado(bloq) {
      sim.classList.toggle('is-locked', bloq);
      if (bloq) {
        body.setAttribute('inert', '');
        body.setAttribute('aria-hidden', 'true');
        gate.removeAttribute('inert');
        gate.removeAttribute('aria-hidden');
      } else {
        body.removeAttribute('inert');
        body.removeAttribute('aria-hidden');
        gate.setAttribute('inert', '');
        gate.setAttribute('aria-hidden', 'true');
      }
    }

    function avisarLoja(dados) {
      try {
        fetch(ENDPOINT_CADASTRO, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(dados),
          keepalive: true
        }).catch(() => { /* o simulador continua liberado mesmo se o e-mail falhar */ });
      } catch (e) { /* idem */ }
    }

    gate.addEventListener('submit', (e) => {
      e.preventDefault();
      const ids = Object.keys(regras);
      const ok = ids.map((id) => checar(id, true)).every(Boolean);
      if (!ok) {
        const primeiro = ids.find((id) => $(id).getAttribute('aria-invalid') === 'true');
        if (primeiro) $(primeiro).focus();
        return;
      }
      cliente = {
        nome: $('sim-nome').value.trim().replace(/\s+/g, ' '),
        nascimento: $('sim-nasc').value,
        cpf: $('sim-cpf').value,
        consentimento: true,
        site: $('sim-site').value,
        pagina: location.href.split('#')[0]
      };
      avisarLoja(cliente);

      const who = $('sim-who');
      who.innerHTML = 'Simulação de <strong></strong>. <button type="button">Alterar dados</button>';
      who.querySelector('strong').textContent = cliente.nome.split(' ')[0];
      who.hidden = false;
      who.querySelector('button').addEventListener('click', () => {
        setBloqueado(true);
        $('sim-nome').focus();
      });

      setBloqueado(false);
      $('sim-carro').focus({ preventScroll: true });
    });

    /* --- Cálculo --- */
    const valor = $('sim-valor');
    const entrada = $('sim-entrada');
    const carro = $('sim-carro');

    ESTOQUE.forEach((c, i) => {
      const op = document.createElement('option');
      op.value = String(i);
      op.textContent = `${nomeCompleto(c)} · ${brl(c.preco)}`;
      carro.appendChild(op);
    });

    const pintar = (r) => {
      const p = ((r.value - r.min) / (r.max - r.min)) * 100;
      r.style.setProperty('--p', p + '%');
    };
    const prazoAtual = () => Number(sim.querySelector('input[name="prazo"]:checked').value);

    function calcular() {
      const v = Number(valor.value);
      const pct = Number(entrada.value);
      const n = prazoAtual();
      const ent = v * pct / 100;
      const fin = v - ent;
      const parcela = fin <= 0 ? 0 : fin * TAXA_MENSAL / (1 - Math.pow(1 + TAXA_MENSAL, -n));
      return { v, pct, n, ent, fin, parcela };
    }

    function atualizar() {
      const r = calcular();
      pintar(valor); pintar(entrada);
      $('sim-valor-out').textContent = brl(r.v);
      $('sim-entrada-out').textContent = `${brl(r.ent)} · ${r.pct}%`;
      $('sim-prazo-out').textContent = `${r.n} meses`;
      $('sim-parcela').textContent = brl(r.parcela);
      $('sim-financiado').textContent = brl(r.fin);
      $('sim-entrada-res').textContent = brl(r.ent);
      $('sim-prazo-res').textContent = `${r.n}x`;
    }

    carro.addEventListener('change', () => {
      const c = ESTOQUE[Number(carro.value)];
      if (carro.value !== '' && c) valor.value = c.preco;
      atualizar();
    });
    valor.addEventListener('input', () => {
      const c = ESTOQUE[Number(carro.value)];
      if (carro.value !== '' && (!c || Number(valor.value) !== c.preco)) carro.value = '';
      atualizar();
    });
    entrada.addEventListener('input', atualizar);
    sim.querySelectorAll('input[name="prazo"]').forEach((r) => r.addEventListener('change', atualizar));
    atualizar();

    /* --- Enviar para o WhatsApp --- */
    $('sim-send').addEventListener('click', () => {
      if (!cliente) { setBloqueado(true); return; }
      const r = calcular();
      const c = carro.value !== '' ? ESTOQUE[Number(carro.value)] : null;
      const linhas = [
        'Olá, LC Veículos! Fiz uma simulação de financiamento no site.',
        '',
        '*Meus dados*',
        `Nome: ${cliente.nome}`,
        `Nascimento: ${cliente.nascimento}`,
        `CPF: ${cliente.cpf}`,
        '',
        '*Simulação*',
        c ? `Carro: ${nomeCompleto(c)}` : null,
        `Valor do carro: ${brl(r.v)}`,
        `Entrada: ${brl(r.ent)} (${r.pct}%)`,
        `Valor financiado: ${brl(r.fin)}`,
        `Prazo: ${r.n}x`,
        `Parcela estimada: ${brl(r.parcela)}/mês`,
        '',
        'Gostaria de seguir com a análise de crédito.'
      ].filter((l) => l !== null);
      window.open(waLink(linhas.join('\n')), '_blank', 'noopener');
    });
  }

  /* ===== Ano no rodapé ===== */
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
