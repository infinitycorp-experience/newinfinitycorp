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

        if (feedback) {
          feedback.className = 'form-feedback success';
          feedback.textContent = '✅ Solicitação enviada com sucesso! Nossa equipe entrará em contato em breve.';
          feedback.style.display = 'block';
        }
        contactForm.reset();
      } catch (err) {
        if (feedback) {
          feedback.className = 'form-feedback error';
          feedback.textContent = '❌ Não foi possível enviar agora. Tente novamente ou ligue para (11) 4063-0424.';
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
