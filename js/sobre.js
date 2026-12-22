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

  // 2. BASE DE DADOS DOS VÍDEOS
  const storiesData = {
    '30-anos': [
      {
        title: "Comemoração de 30 Anos",
        desc: "Três décadas de resiliência, expansão nacional e confiança de centenas de clientes corporativos que crescem junto conosco.",
        video: "img/video/propagandaic.mp4"
      }
    ],
    'eventos': [
      {
        title: "Dell Forum 2026",
        desc: "Apresentação de inovações estratégicas e alinhamento de uma dss maiores fabricantes de tecnologia corporativa.",
        video: "img/video/dellforum2026.mp4"
      },
      {
        title: "Caneca de Ouro 2026",
        desc: "Presença marcante no principal encontro de compras.",
        video: "img/video/canecadeouro2026.mp4"
      },
      {
        title: "Feiras e Congressos do Setor",
        desc: "Presença marcante nos principais encontros de logística, varejo e infraestrutura de TI do Brasil.",
        video: "img/video/video-eventos-3.mp4"
      }
    ],
    'festas': [
      {
        title: "Festas & Confraternizações",
        desc: "Valorizamos as pessoas que fazem a InfinityCorp acontecer. Nossas celebrações e integrações fortalecem o time e a nossa cultura.",
        video: "img/video/video-festas.mp4"
      }
    ],
    'redes-sociais': [
      {
        title: "Redes Sociais & Posts",
        desc: "Acompanhe de perto nossas postagens, dicas práticas gerais sobre tecnologia e tendência.",
        video: "img/video/prop-redes.mp4"
      }
    ]
  };

  // 3. ELEMENTOS E ESTADO
  const categories = document.querySelectorAll('.story-category');
  const video = document.getElementById('storyVideo');

  let activeCategoryKey = '30-anos';
  let activeVideoIndex = 0;

  // Monta os subitens com título e descrição acoplada
  function buildSubnavs() {
    categories.forEach(cat => {
      const key = cat.getAttribute('data-category');
      const list = storiesData[key] || [];
      const subnav = cat.querySelector('.story-subnav');
      const arrow = cat.querySelector('.story-tab__arrow');

      if (!subnav) return;

      // Se tiver mais de 1 vídeo, monta a listinha de sub-itens
      if (list.length > 1) {
        if (arrow) arrow.style.display = 'flex';
        subnav.innerHTML = list.map((item, idx) => `
          <div class="story-subitem ${key === activeCategoryKey && idx === activeVideoIndex ? 'active' : ''}" data-cat="${key}" data-index="${idx}">
            <div class="subitem-header">
              <span class="subitem-dot"></span>
              <span class="subitem-text">${item.title}</span>
            </div>
            <p class="subitem-desc">${item.desc}</p>
          </div>
        `).join('');

        subnav.querySelectorAll('.story-subitem').forEach(itemEl => {
          itemEl.addEventListener('click', (e) => {
            e.stopPropagation();
            const idx = parseInt(itemEl.getAttribute('data-index'), 10);
            loadVideo(key, idx);
          });
        });
      } else if (list.length === 1) {
        // Se tem só 1 vídeo (ex: 30 anos), mostra a descrição logo abaixo do botão
        if (arrow) arrow.style.display = 'none';
        subnav.innerHTML = `
          <div class="story-subitem single-desc active">
            <p class="subitem-desc" style="display:block; padding: 4px 0 0;">${list[0].desc}</p>
          </div>
        `;
      }
    });
  }

  // Carrega e reproduz o vídeo selecionado
  function loadVideo(categoryKey, index = 0) {
    const list = storiesData[categoryKey];
    if (!list || !list[index]) return;

    activeCategoryKey = categoryKey;
    activeVideoIndex = index;
    const current = list[index];

    // Atualiza estado ativo das categorias
    categories.forEach(cat => {
      if (cat.getAttribute('data-category') === categoryKey) {
        cat.classList.add('active');
      } else {
        cat.classList.remove('active');
      }
    });

    // Atualiza item ativo nos submenus
    document.querySelectorAll('.story-subitem:not(.single-desc)').forEach(sub => {
      const subCat = sub.getAttribute('data-cat');
      const subIdx = parseInt(sub.getAttribute('data-index'), 10);
      if (subCat === categoryKey && subIdx === index) {
        sub.classList.add('active');
      } else {
        sub.classList.remove('active');
      }
    });

    // Atualiza e carrega o vídeo mantendo a prévia do 1º frame
    if (video && current.video) {
      video.style.opacity = '0.4';
      setTimeout(() => {
        video.pause();
        video.src = current.video + '#t=0.001';
        video.load();
        video.style.opacity = '1';
        video.play().catch(() => {});
      }, 100);
    }
  }

  // Eventos de ativação das categorias
  categories.forEach(cat => {
    const tabBtn = cat.querySelector('.story-tab');
    if (!tabBtn) return;

    function activateCategory() {
      const key = cat.getAttribute('data-category');
      if (activeCategoryKey !== key) {
        loadVideo(key, 0);
      }
    }

    tabBtn.addEventListener('click', activateCategory);
    tabBtn.addEventListener('mouseenter', activateCategory);
  });

  // Inicialização
  buildSubnavs();
  loadVideo('30-anos', 0);

});
