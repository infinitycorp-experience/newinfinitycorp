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

  // 2. BASE DE DADOS DOS VÍDEOS (Adicione ou altere vídeos aqui)
  const storiesData = {
    '30-anos': [
      {
        title: "Comemoração de 30 Anos",
        desc: "Três décadas de resiliência, expansão nacional e confiança de centenas de clientes corporativos que crescem junto conosco.",
        video: "img/video/video-30-anos.mp4"
      }
    ],
    'eventos': [
      {
        title: "Convenção Anual & Parcerias",
        desc: "Apresentação de inovações estratégicas e alinhamento com os maiores fabricantes de tecnologia corporativa.",
        video: "img/video/video-eventos.mp4"
      },
      {
        title: "Workshops & Treinamento Técnico",
        desc: "Capacitação contínua da equipe para implantações ágeis, rotinas preventivas e suporte humanizado.",
        video: "img/video/video-eventos-2.mp4"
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
        title: "Redes Sociais & Bastidores",
        desc: "Acompanhe de perto nosso dia a dia operacional, entregas de lotes de equipamentos e dicas práticas de gestão de tecnologia.",
        video: "img/video/video-redes-sociais.mp4"
      }
    ]
  };

  // 3. ELEMENTOS DA TELA
  const tabs = document.querySelectorAll('.story-tab');
  const video = document.getElementById('storyVideo');
  const titleEl = document.getElementById('storyTitle');
  const descEl = document.getElementById('storyDesc');
  const overlay = document.getElementById('storyOverlay');
  let playlistNav = document.getElementById('storyPlaylistNav');

  // Cria a barra de botões de playlist dinamicamente caso ela não exista no HTML
  if (!playlistNav && overlay) {
    playlistNav = document.createElement('div');
    playlistNav.id = 'storyPlaylistNav';
    playlistNav.className = 'story-playlist-nav';
    overlay.parentNode.insertBefore(playlistNav, overlay);
  }

  let currentCategory = '30-anos';
  let currentVideoIndex = 0;

  // Função para identificar a chave da categoria mesmo sem data-category
  function getCategoryKey(tabElement) {
    if (tabElement.dataset.category) {
      return tabElement.dataset.category.toLowerCase();
    }
    const label = tabElement.querySelector('.story-tab__label')?.textContent.trim().toLowerCase() || '';
    if (label.includes('30')) return '30-anos';
    if (label.includes('evento')) return 'eventos';
    if (label.includes('festa')) return 'festas';
    if (label.includes('rede') || label.includes('social')) return 'redes-sociais';
    return '30-anos';
  }

  // Renderiza os botões de seleção de múltiplos vídeos
  function renderPlaylistControls(videoList) {
    if (!playlistNav) return;

    if (!videoList || videoList.length <= 1) {
      playlistNav.innerHTML = '';
      playlistNav.style.display = 'none';
      return;
    }

    playlistNav.style.display = 'flex';
    playlistNav.innerHTML = videoList.map((item, idx) => `
      <button type="button" class="story-pill ${idx === currentVideoIndex ? 'active' : ''}" data-index="${idx}">
        Vídeo ${idx + 1}
      </button>
    `).join('');

    // Eventos de clique nas pílulas de vídeo
    playlistNav.querySelectorAll('.story-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextIndex = parseInt(btn.getAttribute('data-index'), 10);
        if (nextIndex !== currentVideoIndex) {
          loadVideo(currentCategory, nextIndex);
        }
      });
    });
  }

  // Carrega o vídeo e atualiza textos
  function loadVideo(category, index = 0) {
    const list = storiesData[category];
    if (!list || !list[index]) return;

    currentCategory = category;
    currentVideoIndex = index;
    const currentItem = list[index];

    // Transição suave
    if (overlay) overlay.style.opacity = '0.3';
    if (video) video.style.opacity = '0.4';

    setTimeout(() => {
      if (titleEl) {
        titleEl.innerHTML = `<span class="indicator-dot"></span> ${currentItem.title}`;
      }
      if (descEl) {
        descEl.textContent = currentItem.desc;
      }
      if (overlay) overlay.style.opacity = '1';

      if (video && currentItem.video) {
        video.pause();
        video.src = currentItem.video;
        video.load();
        video.style.opacity = '1';
        video.play().catch(() => {
          // Trata navegadores que bloqueiam autoplay sem interação prévia
        });
      }

      renderPlaylistControls(list);
    }, 150);
  }

  // 4. ATIVAÇÃO DAS ABAS LATERAIS
  if (tabs.length) {
    tabs.forEach(tab => {
      function handleTabActivation() {
        if (tab.classList.contains('active') && currentCategory === getCategoryKey(tab)) return;

        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const catKey = getCategoryKey(tab);
        loadVideo(catKey, 0);
      }

      tab.addEventListener('mouseenter', handleTabActivation);
      tab.addEventListener('click', handleTabActivation);
    });

    // Inicia na aba que estiver com a classe .active
    const initialActive = document.querySelector('.story-tab.active') || tabs[0];
    if (initialActive) {
      loadVideo(getCategoryKey(initialActive), 0);
    }
  }

});
