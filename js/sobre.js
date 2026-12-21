/* ========================================================
   CONTROLE ESPECÍFICO - PÁGINA SOBRE NÓS
   InfinityCorp
   ======================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. CARREGAMENTO DINÂMICO DO FOOTER
  const footerContainer = document.getElementById('footer-container');
  if (footerContainer) {
    fetch('footer.html')
      .then(res => res.text())
      .then(html => { footerContainer.innerHTML = html; })
      .catch(err => console.warn('Footer indisponível:', err));
  }

  // 2. INTERATIVIDADE DA SEÇÃO "NOSSAS HISTÓRIAS" (HOVER & CLIQUE)
  const tabs = document.querySelectorAll('.story-tab');
  const video = document.getElementById('storyVideo');
  const titleEl = document.getElementById('storyTitle');
  const descEl = document.getElementById('storyDesc');
  const overlay = document.getElementById('storyOverlay');

  if (tabs.length && video && titleEl && descEl) {
    tabs.forEach(tab => {
      
      function activateTab() {
        if (tab.classList.contains('active')) return;

        // Remove a classe ativa de todos e adiciona no tab atual
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Obtém os dados da aba
        const videoSrc = tab.getAttribute('data-video');
        const titleText = tab.getAttribute('data-title');
        const descText = tab.getAttribute('data-desc');

        // Efeito de transição suave do texto
        if (overlay) overlay.style.opacity = '0.3';

        setTimeout(() => {
          titleEl.innerHTML = `<span class="indicator-dot"></span> ${titleText}`;
          descEl.textContent = descText;
          if (overlay) overlay.style.opacity = '1';

          // Atualiza o vídeo com fallback
          if (videoSrc) {
            video.pause();
            video.src = videoSrc;
            video.load();
            video.play().catch(() => {
              // Silencia erros de autoplay do navegador caso o usuário não tenha interagido
            });
          }
        }, 150);
      }

      // Ativa tanto ao passar o mouse quanto ao tocar no celular
      tab.addEventListener('mouseenter', activateTab);
      tab.addEventListener('click', activateTab);
    });
  }

});
