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

  if (form) {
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

        if (feedback) {
          feedback.className = 'form-feedback success';
          feedback.textContent = '✅ Solicitação enviada com sucesso! Nossa equipe entrará em contato em breve.';
          feedback.style.display = 'block';
        }
        form.reset();
        setTimeout(() => {
          closeModal();
          if (feedback) {
            feedback.className = 'form-feedback';
            feedback.textContent = '';
            feedback.style.display = 'none';
          }
        }, 2500);
      } catch (err) {
        if (feedback) {
          feedback.className = 'form-feedback error';
          feedback.textContent = '❌ Não foi possível enviar agora. Tente novamente ou ligue para (11) 4063-0424.';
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
