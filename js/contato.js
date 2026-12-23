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

});
