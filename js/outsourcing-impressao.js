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

  // 2. CARROSSEL DE CARDS: "A SOLUÇÃO INTELIGENTE" (AUTOPLAY STEP-BY-STEP)
  const track = document.getElementById('intelligentTrack');
  const prevBtn = document.getElementById('solPrevBtn');
  const nextBtn = document.getElementById('solNextBtn');
  const carouselWrapper = document.querySelector('.intelligent__carousel-wrapper');

  if (track && prevBtn && nextBtn) {
    let currentIndex = 0;
    const cards = track.querySelectorAll('.card-feature');
    let autoplayTimer = null;
    const intervalTime = 3000; // 3 segundos de pausa entre cada slide

    function updateCarousel() {
      if (!cards[0]) return;
      const cardWidth = cards[0].offsetWidth + 22; // 22px gap
      track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }

    function getMaxIndex() {
      const isMobile = window.innerWidth <= 768;
      // No mobile passa de 1 em 1; no desktop exibe 2 cards por vez
      return isMobile ? cards.length - 1 : cards.length - 2;
    }

    function nextSlide() {
      const maxIndex = getMaxIndex();
      currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      updateCarousel();
    }

    function prevSlide() {
      const maxIndex = getMaxIndex();
      currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
      updateCarousel();
    }

    function startAutoplay() {
      stopAutoplay();
      autoplayTimer = setInterval(nextSlide, intervalTime);
    }

    function stopAutoplay() {
      if (autoplayTimer) clearInterval(autoplayTimer);
    }

    function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    // Ações dos botões
    nextBtn.addEventListener('click', () => {
      nextSlide();
      restartAutoplay();
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      restartAutoplay();
    });

    // Pausa quando o mouse está sobre o carrossel para leitura
    if (carouselWrapper) {
      carouselWrapper.addEventListener('mouseenter', stopAutoplay);
      carouselWrapper.addEventListener('mouseleave', startAutoplay);
    }

    window.addEventListener('resize', updateCarousel);

    // Inicia o autoplay
    startAutoplay();
  }

  // 3. DUPLICAÇÃO AUTOMÁTICA DOS CARDS DE VANTAGENS (LOOP INFINITO PERFEITO)
  const marqueeTrack = document.querySelector('.benefits-marquee-track');
  if (marqueeTrack) {
    // Clona os 8 cards para preencher a esteira e o loop girar infinitamente sem buracos
    const cloneCards = marqueeTrack.innerHTML;
    marqueeTrack.innerHTML += cloneCards;
  }

});
