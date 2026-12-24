// ===== CONTROLE DO MENU, MEGA MENU E MOBILE (iOS & ANDROID) =====
document.addEventListener('DOMContentLoaded', () => {

  /* ========================================================
     1. CONTROLE DO MENU MOBILE (GAVETA + ANIMAÇÃO "X")
     ======================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const dropdownItem = document.querySelector('.nav__item--dropdown');
  const dropdownLink = dropdownItem ? dropdownItem.querySelector('.nav__link') : null;

  if (menuToggle && nav) {
    // Abrir / Fechar menu mobile ao tocar no ícone de 3 linhas
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = nav.classList.toggle('is-open');
      nav.classList.toggle('active', isOpen);
      menuToggle.classList.toggle('is-active', isOpen);
      menuToggle.classList.toggle('active', isOpen);

      // Evita rolagem indesejada de fundo no celular com menu aberto
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Acordeão de "Serviços" no Mobile (Telas até 900px)
    if (dropdownLink && dropdownItem) {
      dropdownLink.addEventListener('click', (e) => {
        if (window.innerWidth <= 900) {
          e.preventDefault(); // Não pula a página
          dropdownItem.classList.toggle('is-open');
          dropdownItem.classList.toggle('active');
        }
      });
    }

    // Fechar menu ao tocar em qualquer link interno
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        // Se for o link pai de Serviços no mobile, não fecha o menu principal
        if (window.innerWidth <= 900 && link === dropdownLink) return;

        nav.classList.remove('is-open', 'active');
        menuToggle.classList.remove('is-active', 'active');
        document.body.style.overflow = '';
      });
    });

    // Fechar ao tocar fora da gaveta do menu
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !menuToggle.contains(e.target)) {
        nav.classList.remove('is-open', 'active');
        menuToggle.classList.remove('is-active', 'active');
        document.body.style.overflow = '';
      }
    });

    // Restaura o estado caso a janela seja redimensionada para desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open', 'active');
        menuToggle.classList.remove('is-active', 'active');
        document.body.style.overflow = '';
        if (dropdownItem) dropdownItem.classList.remove('is-open', 'active');
      }
    });
  }

  /* ========================================================
     2. MEGA MENU INTERATIVO (EXCLUSIVO DESKTOP)
     ======================================================== */
  const megaItems = document.querySelectorAll('.mega-menu__item');
  const megaBg = document.getElementById('megaFeaturedBg');
  const megaBadge = document.getElementById('megaFeaturedBadge');
  const megaTitle = document.getElementById('megaFeaturedTitle');
  const megaDesc = document.getElementById('megaFeaturedDesc');

  const defaultFeatured = {
    img: 'img/hero/fundo-hero.png',
    badge: 'ATENDIMENTO ESPECIALIZADO',
    title: 'Vamos conversar?',
    desc: 'Um especialista da InfinityCorp mostra a solução que melhor se encaixa na sua operação.'
  };

  if (megaItems.length > 0 && megaBg) {
    megaItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        const img = item.getAttribute('data-img');
        const badge = item.getAttribute('data-badge');
        const title = item.getAttribute('data-title');
        const desc = item.getAttribute('data-desc');

        megaBg.style.opacity = '0.35';
        setTimeout(() => {
          megaBg.style.backgroundImage = `url('${img}')`;
          megaBg.style.opacity = '1';
        }, 140);

        if (megaBadge) megaBadge.textContent = badge;
        if (megaTitle) megaTitle.textContent = title;
        if (megaDesc) megaDesc.textContent = desc;
      });
    });

    const megaMenu = document.getElementById('megaMenu');
    if (megaMenu) {
      megaMenu.addEventListener('mouseleave', () => {
        megaBg.style.opacity = '0.35';
        setTimeout(() => {
          megaBg.style.backgroundImage = `url('${defaultFeatured.img}')`;
          megaBg.style.opacity = '1';
        }, 140);

        if (megaBadge) megaBadge.textContent = defaultFeatured.badge;
        if (megaTitle) megaTitle.textContent = defaultFeatured.title;
        if (megaDesc) megaDesc.textContent = defaultFeatured.desc;
      });
    }
  }

  /* ========================================================
     3. PRÉ-CARREGAMENTO EM CACHE DAS IMAGENS DO MENU
     ======================================================== */
  const menuImages = [
    'img/menu/menu-impressao.webp',
    'img/menu/menu-notebooks.webp',
    'img/menu/menu-mobile.webp',
    'img/menu/menu-automacao.webp'
  ];
  menuImages.forEach(src => {
    const img = new Image();
    img.src = src;
  });

  /* ========================================================
     4. CONTROLE DAS ABAS / DIFERENCIAIS (PROBLEMA 7)
     Pausa a rotação automática ao tocar ou interagir no Mobile
     ======================================================== */
  const tabContainers = document.querySelectorAll('.tabs, .diferenciais-tabs, .tabs-wrapper, [data-tabs]');
  tabContainers.forEach(container => {
    const pauseTabs = () => {
      // Procura timers globais de carrossel/abas e cancela
      if (window.tabTimer) clearInterval(window.tabTimer);
      if (window.tabsInterval) clearInterval(window.tabsInterval);
      if (window.diferenciaisTimer) clearInterval(window.diferenciaisTimer);
    };

    container.addEventListener('touchstart', pauseTabs, { passive: true });
    container.addEventListener('click', pauseTabs);
  });

  /* ========================================================
     5. CARTÕES DE SEGMENTO: SUPORTE A TOQUE NO MOBILE (PROBLEMA 8)
     Substitui o efeito de hover pelo toque sem sobrepor o topo
     ======================================================== */
  const segmentCards = document.querySelectorAll('.segment-card, .segmento-card, .card-segmento');
  segmentCards.forEach(card => {
    card.addEventListener('click', function (e) {
      if (window.innerWidth <= 900) {
        const isCurrentActive = this.classList.contains('is-active') || this.classList.contains('active');

        // Fecha outros cards abertos para manter a leitura limpa
        segmentCards.forEach(c => {
          c.classList.remove('is-active');
          c.classList.remove('active');
        });

        // Alterna o selecionado
        if (!isCurrentActive) {
          this.classList.add('is-active');
          this.classList.add('active');
        }
      }
    });
  });

});
