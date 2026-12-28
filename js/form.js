/* ========================================================
   CONTROLE DO MODAL DE ORÇAMENTO (js/form.js)
   InfinityCorp
   ======================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('quoteModal');
  const closeBtn = document.getElementById('closeQuoteModal');
  const form = document.getElementById('quoteForm');

  if (!modal) return;

  function openModal() {
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden'; // Trava o scroll da página atrás
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.style.overflow = ''; // Destrava o scroll
    if (window.__icResetSucesso) window.__icResetSucesso();
  }

  // 1. ABRIR O MODAL (Escuta global: funciona para o botão flutuante, footer e qualquer página)
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-modal="orcamento"], .btn-open-orcamento');
    if (trigger) {
      e.preventDefault();
      openModal();
    }
  });

  // 2. FECHAR O MODAL (Botão X, clique fora e tecla ESC)
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  // 3. MÁSCARA AUTOMÁTICA PARA CNPJ (00.000.000/0000-00)
  const cnpjInput = document.getElementById('modalCnpj');
  if (cnpjInput) {
    cnpjInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.length > 14) v = v.slice(0, 14);
      v = v.replace(/^(\d{2})(\d)/, '$1.$2');
      v = v.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
      v = v.replace(/\.(\d{3})(\d)/, '.$1/$2');
      v = v.replace(/(\d{4})(\d)/, '$1-$2');
      e.target.value = v;
    });
  }

  // 4. MÁSCARA AUTOMÁTICA PARA TELEFONE ((00) 00000-0000)
  const telInput = document.getElementById('modalTelefone');
  if (telInput) {
    telInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.length > 11) v = v.slice(0, 11);
      if (v.length > 10) {
        v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
      } else if (v.length > 5) {
        v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
      } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
      }
      e.target.value = v;
    });
  }

  // 5. ENVIO REAL PARA O APPS SCRIPT DE LEADS (planilha + e-mail no Workspace)
  // URL pública de recebimento publicada pelo Tácio em 28/12/2026.
  // Não é senha nem token: é só o endereço que recebe o formulário.
  const LEADS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbz41k3WxR2qi-XkPUgMrMojH1MSuoe1nKmWovGwNVMGn5i77yMGINB--hcoxOgXIkwt/exec';

  // Nome amigável da página para a coluna Origem da planilha
  function nomeDaPagina() {
    const arquivo = window.location.pathname.split('/').pop() || 'index.html';
    const nomes = {
      'index.html': 'Home',
      'sobre.html': 'Sobre Nós',
      'outsourcing-impressao.html': 'Outsourcing de Impressão',
      'locacao-notebooks.html': 'Locação de Notebooks',
      'outsourcing-automacao.html': 'Outsourcing de Automação',
      'locacao-mobile.html': 'Locação de Mobile'
    };
    return nomes[arquivo] || arquivo;
  }

  // 6. EXPERIÊNCIA DE ENVIO: barra de progresso, tela de sucesso
  // com SVG animado e contagem regressiva de fechamento (7s).
  const SUCESSO_SEGUNDOS = 7;
  const container = modal.querySelector('.modal-container');
  let sucessoTimer = null;
  let sucessoInterval = null;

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
    '<p class="ic-success__count"></p>' +
    '<div class="ic-success__countbar" aria-hidden="true"><div class="ic-success__countfill"></div></div>' +
    '<button type="button" class="ic-success__btn">Fechar agora</button>';
  if (container) container.appendChild(painelSucesso);
  const countEl = painelSucesso.querySelector('.ic-success__count');
  const countFill = painelSucesso.querySelector('.ic-success__countfill');
  painelSucesso.querySelector('.ic-success__btn').addEventListener('click', closeModal);

  function limparTimersSucesso() {
    if (sucessoTimer) { clearTimeout(sucessoTimer); sucessoTimer = null; }
    if (sucessoInterval) { clearInterval(sucessoInterval); sucessoInterval = null; }
  }

  // Volta o modal ao estado inicial (formulário limpo, sem painel)
  window.__icResetSucesso = function () {
    limparTimersSucesso();
    painelSucesso.classList.remove('is-visible');
    if (container) container.classList.remove('ic-success-open');
    if (form) form.reset();
    const feedback = document.getElementById('modalFeedback');
    if (feedback) {
      feedback.className = 'form-feedback';
      feedback.textContent = '';
      feedback.style.display = 'none';
    }
  };

  function mostrarSucesso() {
    // Reinicia as animações do SVG a cada envio
    painelSucesso.classList.remove('is-visible');
    void painelSucesso.offsetWidth;
    // Esconde formulário e cabeçalho (inclusive o botão Enviar)
    // enquanto o sucesso estiver visível; o reset restaura tudo.
    if (container) {
      container.classList.add('ic-success-open');
      container.scrollTop = 0;
    }
    painelSucesso.classList.add('is-visible');
    painelSucesso.focus({ preventScroll: true });

    let restante = SUCESSO_SEGUNDOS;
    const atualizar = () => {
      countEl.textContent = 'Fechando automaticamente em ' + restante + 's';
      countFill.style.transition = 'none';
      countFill.style.width = (restante / SUCESSO_SEGUNDOS * 100) + '%';
      void countFill.offsetWidth;
      countFill.style.transition = 'width 1s linear';
      countFill.style.width = ((restante - 1) / SUCESSO_SEGUNDOS * 100) + '%';
    };
    atualizar();
    limparTimersSucesso();
    sucessoInterval = setInterval(() => {
      restante -= 1;
      if (restante > 0) atualizar();
    }, 1000);
    sucessoTimer = setTimeout(closeModal, SUCESSO_SEGUNDOS * 1000);
  }

  if (form) {
    // Barra de progresso injetada logo acima do botão de envio
    const progresso = document.createElement('div');
    progresso.className = 'ic-send-progress';
    progresso.setAttribute('aria-hidden', 'true');
    progresso.innerHTML =
      '<div class="ic-send-progress__label"><span class="ic-send-spinner"></span>Enviando sua solicitação...</div>' +
      '<div class="ic-send-progress__track"><div class="ic-send-progress__fill"></div></div>';
    const submitBtn0 = form.querySelector('[type="submit"]');
    if (submitBtn0) form.insertBefore(progresso, submitBtn0);
    const progressoFill = progresso.querySelector('.ic-send-progress__fill');
    let progressoRaf = null;

    function iniciarProgresso() {
      progresso.classList.add('is-visible');
      let pct = 0;
      progressoFill.style.width = '0%';
      const passo = () => {
        // Avança rápido no começo e desacelera perto de 88%:
        // só completa (100%) quando o envio realmente termina.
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

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const feedback = document.getElementById('modalFeedback');
      const submitBtn = form.querySelector('[type="submit"]');
      const textoOriginal = submitBtn ? submitBtn.textContent : '';

      const dados = Object.fromEntries(new FormData(form).entries());
      dados.origem = nomeDaPagina();
      if (!('website' in dados)) dados.website = '';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';
      }
      if (feedback) {
        feedback.className = 'form-feedback';
        feedback.textContent = '';
        feedback.style.display = 'none';
      }
      iniciarProgresso();

      try {
        // no-cors + text/plain: o Apps Script recebe, mas não devolve
        // resposta legível para o navegador. Sucesso = envio concluído
        // sem erro de rede; a prova é a linha na planilha e o e-mail.
        await fetch(LEADS_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(dados)
        });

        pararProgresso(true);
        form.reset();
        // Respira com a barra em 100% antes da tela de sucesso
        setTimeout(() => {
          esconderProgresso();
          mostrarSucesso();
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
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = textoOriginal;
        }
      }
    });
  }
});
