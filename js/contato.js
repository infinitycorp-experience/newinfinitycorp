/* ========================================================
   CONTROLE DA PÁGINA DE CONTATO - InfinityCorp
   ======================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Carregamento dinâmico do footer padronizado
  const footerContainer = document.getElementById('footer-container');
  if (footerContainer) {
    fetch('footer.html')
      .then(res => res.text())
      .then(html => { footerContainer.innerHTML = html; })
      .catch(err => console.warn('Footer indisponível:', err));
  }

  // 2. Menu mobile
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('is-open');
      menuToggle.classList.toggle('is-active');
    });
  }


  // 3. Envio do formulário de contato para o Apps Script de leads
  // (planilha + e-mail no Workspace). URL pública de recebimento,
  // publicada pelo Tácio em 28/12/2026; não é senha nem token.
  const LEADS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbz41k3WxR2qi-XkPUgMrMojH1MSuoe1nKmWovGwNVMGn5i77yMGINB--hcoxOgXIkwt/exec';
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    // Barra de progresso logo acima do botão de envio
    const progresso = document.createElement('div');
    progresso.className = 'ic-send-progress';
    progresso.setAttribute('aria-hidden', 'true');
    progresso.innerHTML =
      '<div class="ic-send-progress__label"><span class="ic-send-spinner"></span>Enviando sua solicitação...</div>' +
      '<div class="ic-send-progress__track"><div class="ic-send-progress__fill"></div></div>';
    const submitBtn0 = contactForm.querySelector('[type="submit"]');
    if (submitBtn0) contactForm.insertBefore(progresso, submitBtn0);
    const progressoFill = progresso.querySelector('.ic-send-progress__fill');
    let progressoRaf = null;

    function iniciarProgresso() {
      progresso.classList.add('is-visible');
      let pct = 0;
      progressoFill.style.width = '0%';
      const passo = () => {
        // Só completa (100%) quando o envio realmente termina.
        pct += (88 - pct) * 0.045 + 0.15;
        if (pct > 88) pct = 88;
        progressoFill.style.width = pct + '%';
        if (pct < 88) progressoRaf = requestAnimationFrame(passo);
      };
      progressoRaf = requestAnimationFrame(passo);
    }
    function pararProgresso(completar) {
      if (progressoRaf) cancelAnimationFrame(progressoRaf);
      progressoRaf = null;
      if (completar) progressoFill.style.width = '100%';
    }
    function esconderProgresso() {
      pararProgresso(false);
      progresso.classList.remove('is-visible');
      progressoFill.style.width = '0%';
    }

    // Painel de sucesso no lugar do formulário
    const painelSucesso = document.createElement('div');
    painelSucesso.className = 'ic-success';
    painelSucesso.setAttribute('role', 'status');
    painelSucesso.setAttribute('aria-live', 'polite');
    painelSucesso.tabIndex = -1;
    painelSucesso.innerHTML =
      '<svg class="ic-success__svg" viewBox="0 0 80 80" aria-hidden="true">' +
        '<circle class="ic-success__ring" cx="40" cy="40" r="34"></circle>' +
        '<path class="ic-success__check" d="M26 41.5 L36 51 L55 30"></path>' +
      '</svg>' +
      '<h3 class="ic-success__title">Obrigado pelo contato!</h3>' +
      '<p class="ic-success__text">Recebemos sua solicitação. Nossa equipe entrará em contato em breve.</p>' +
      '<button type="button" class="ic-success__btn">Enviar outra mensagem</button>';
    contactForm.parentNode.insertBefore(painelSucesso, contactForm.nextSibling);
    painelSucesso.querySelector('.ic-success__btn').addEventListener('click', () => {
      painelSucesso.classList.remove('is-visible');
      contactForm.style.display = '';
      const nome = document.getElementById('nome');
      if (nome) nome.focus();
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const feedback = document.getElementById('contactFeedback');
      const submitBtn = contactForm.querySelector('[type="submit"]');
      const btnLabel = submitBtn ? submitBtn.querySelector('span') : null;
      const textoOriginal = btnLabel ? btnLabel.textContent : '';

      const dados = Object.fromEntries(new FormData(contactForm).entries());
      dados.cnpj = dados.cnpj || '';
      dados.mensagem = dados.mensagem || '';
      dados.origem = 'Contato';
      if (!('website' in dados)) dados.website = '';

      if (submitBtn) submitBtn.disabled = true;
      if (btnLabel) btnLabel.textContent = 'Enviando...';
      if (feedback) {
        feedback.className = 'form-feedback';
        feedback.textContent = '';
        feedback.style.display = 'none';
      }
      iniciarProgresso();

      try {
        // no-cors + text/plain: o Apps Script recebe, mas não devolve
        // resposta legível. Sucesso = envio sem erro de rede; a prova
        // é a linha na planilha e o e-mail de aviso.
        await fetch(LEADS_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(dados)
        });

        pararProgresso(true);
        contactForm.reset();
        setTimeout(() => {
          esconderProgresso();
          contactForm.style.display = 'none';
          painelSucesso.classList.remove('is-visible');
          void painelSucesso.offsetWidth; // reinicia animação do SVG
          painelSucesso.classList.add('is-visible');
          painelSucesso.focus({ preventScroll: true });
          painelSucesso.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 450);
      } catch (err) {
        esconderProgresso();
        if (feedback) {
          feedback.setAttribute('role', 'alert');
          feedback.className = 'form-feedback error';
          feedback.textContent = 'Não foi possível enviar agora. Tente novamente ou ligue para (11) 4063-0424.';
          feedback.style.display = 'block';
        }
        // Dados mantidos no formulário para a pessoa tentar de novo
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (btnLabel) btnLabel.textContent = textoOriginal;
      }
    });
  }

});
