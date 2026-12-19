/* LC Veículos — aviso de cookies
   O site não usa cookies próprios. O mapa do Google (cookies de terceiros)
   só carrega depois que o visitante aceita. A escolha fica salva neste navegador. */
(function () {
  'use strict';

  const CHAVE = 'lc-cookies-v1';
  const ler = () => { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } };
  const salvar = (v) => { try { localStorage.setItem(CHAVE, v); } catch (e) { /* sem armazenamento */ } };

  /* Mapa: só carrega com aceite (ou se o visitante pedir naquele momento) */
  function carregarMapas() {
    document.querySelectorAll('iframe[data-src]').forEach((f) => {
      f.src = f.dataset.src;
      f.removeAttribute('data-src');
      const aviso = f.parentElement.querySelector('.map-consent');
      if (aviso) aviso.remove();
    });
  }
  document.querySelectorAll('[data-load-map]').forEach((b) => b.addEventListener('click', carregarMapas));

  /* Banner */
  const banner = document.createElement('div');
  banner.className = 'cookie';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Aviso de cookies');
  banner.hidden = true;
  banner.innerHTML = `
    <p class="cookie__text">
      Não usamos cookies próprios de rastreamento. O mapa do Google, na seção de contato, usa cookies do Google e só carrega se você aceitar.
      <a href="politica-de-privacidade.html#cookies">Saiba mais</a>
    </p>
    <div class="cookie__actions">
      <button type="button" class="btn btn--ghost" data-cookie="recusado">Recusar</button>
      <button type="button" class="btn btn--primary" data-cookie="aceito">Aceitar</button>
    </div>`;
  document.body.appendChild(banner);

  function aplicar(v) {
    if (v === 'aceito') carregarMapas();
  }

  banner.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cookie]');
    if (!b) return;
    salvar(b.dataset.cookie);
    aplicar(b.dataset.cookie);
    banner.hidden = true;
  });

  document.querySelectorAll('[data-cookie-prefs]').forEach((b) => b.addEventListener('click', (e) => {
    e.preventDefault();
    banner.hidden = false;
    banner.querySelector('[data-cookie="aceito"]').focus();
  }));

  const escolha = ler();
  if (escolha) aplicar(escolha);
  else banner.hidden = false;
})();
