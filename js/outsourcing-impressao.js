/* ========================================================
   CONTROLE ESPECÍFICO - OUTSOURCING DE IMPRESSÃO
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

  // 2. CARROSSEL DE CARDS: "A SOLUÇÃO INTELIGENTE"
  const track = document.getElementById('intelligentTrack');
  const prevBtn = document.getElementById('solPrevBtn');
  const nextBtn = document.getElementById('solNextBtn');

  if (track && prevBtn && nextBtn) {
    let currentIndex = 0;
    const cards = track.querySelectorAll('.card-feature');

    function updateCarousel() {
      // Calcula a largura de um card + gap
      const cardWidth = cards[0].offsetWidth + 22; // 22px é o gap definido no CSS
      track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }

    function getMaxIndex() {
      const isMobile = window.innerWidth <= 768;
      // No mobile passa de 1 em 1; no desktop exibe 2 cards por vez
      return isMobile ? cards.length - 1 : cards.length - 2;
    }

    nextBtn.addEventListener('click', () => {
      const maxIndex = getMaxIndex();
      currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
      const maxIndex = getMaxIndex();
      currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
      updateCarousel();
    });

    window.addEventListener('resize', updateCarousel);
  }

  // 3. DUPLICAÇÃO AUTOMÁTICA DOS CARDS DE VANTAGENS (LOOP INFINITO PERFEITO)
  const marqueeTrack = document.querySelector('.benefits-marquee-track');
  if (marqueeTrack) {
    // Clona os 8 cards para preencher a esteira e o loop girar infinitamente sem buracos
    const cloneCards = marqueeTrack.innerHTML;
    marqueeTrack.innerHTML += cloneCards;
  }

});
