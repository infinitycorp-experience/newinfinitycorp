// ===== CONTROLE DO MENU E MEGA MENU =====
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Toggle
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }

  // Mega Menu Interativo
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

  // Pré-carregamento das imagens em cache para hover instantâneo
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
});
