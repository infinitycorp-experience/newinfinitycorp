/* ========================================================
   CONTROLE DO MODAL DE ORÇAMENTO (js/form.js)
   InfinityCorp
   ======================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('quoteModal');
  const closeBtn = document.getElementById('closeQuoteModal');
  const form = document.getElementById('quoteForm');

  if (!modal) return;

  // 1. ABRIR O MODAL: Botão flutuante OU qualquer link com data-open-modal="orcamento"
  const openTriggers = document.querySelectorAll('[data-open-modal="orcamento"], .btn-open-orcamento');
  
  openTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  function openModal() {
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden'; // Trava o scroll da página atrás
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.style.overflow = ''; // Destrava o scroll
  }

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

  // 5. ESTRUTURA PREPARADA PARA QUANDO FOR LIGAR A API
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = document.getElementById('modalFeedback');
      
      // Simulação visual de envio
      feedback.className = 'form-feedback success';
      feedback.textContent = '✅ Dados validados! (Aguardando integração da API)';
      feedback.style.display = 'block';

      setTimeout(() => {
        // form.reset();
        // closeModal();
      }, 2500);
    });
  }
});
