/* ========================================================
   SCRIPTS DA PÁGINA HOME (js/home.js) - InfinityCorp
   ======================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------
  // 1. HUB INTERATIVO (HERO)
  // --------------------------------------------------------
  const hubNodesContainer = document.getElementById('hubNodes');
  const nodes = document.querySelectorAll('.hub-node');
  let closeTimeout = null;

  if (hubNodesContainer && nodes.length > 0) {
    nodes.forEach(node => {
      const lineId = node.getAttribute('data-line');
      const nodeColor = node.getAttribute('data-color') || '#38bdf8';
      const lineEl = document.getElementById(lineId);

      node.addEventListener('mouseenter', () => {
        clearTimeout(closeTimeout);
        nodes.forEach(n => { if (n !== node) n.classList.remove('is-active'); });
        node.classList.add('is-active');
        hubNodesContainer.classList.add('is-hovering');

        document.querySelectorAll('.hub-line').forEach(l => {
          l.classList.remove('active');
          l.style.stroke = '';
          l.style.filter = '';
        });

        if (lineEl) {
          lineEl.classList.add('active');
          lineEl.style.stroke = nodeColor;
          lineEl.style.filter = `drop-shadow(0 0 8px ${nodeColor})`;
        }
      });

      node.addEventListener('mouseleave', () => {
        closeTimeout = setTimeout(() => {
          node.classList.remove('is-active');
          hubNodesContainer.classList.remove('is-hovering');
          if (lineEl) {
            lineEl.classList.remove('active');
            lineEl.style.stroke = '';
            lineEl.style.filter = '';
          }
        }, 350);
      });

      // Toque no celular: mouseenter abre; tocar de novo no
      // mesmo nó fecha (o mouseleave não dispara no toque e
      // o cartão ficava grudado). Link do cartão navega normal.
      node.addEventListener('click', (e) => {
        if (window.innerWidth > 768) return;
        if (e.target.closest('.hub-tooltip__link')) return;
        if (node.dataset.tapOpen === '1') {
          node.dataset.tapOpen = '';
          node.classList.remove('is-active');
          hubNodesContainer.classList.remove('is-hovering');
          if (lineEl) {
            lineEl.classList.remove('active');
            lineEl.style.stroke = '';
            lineEl.style.filter = '';
          }
        } else {
          nodes.forEach(n => { n.dataset.tapOpen = ''; });
          node.dataset.tapOpen = '1';
          node.classList.add('is-active');
          hubNodesContainer.classList.add('is-hovering');
        }
      });
    });
  }

  // --------------------------------------------------------
  // 2. CONTADORES ANIMADOS (STATS)
  // --------------------------------------------------------
  const counters = document.querySelectorAll('.counter');
  if (counters.length > 0) {
    const animateCounter = (counter) => {
      const target = +counter.getAttribute('data-target');
      const duration = 2000;
      const start = performance.now();
      const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(eased * target).toLocaleString('pt-BR');
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  // --------------------------------------------------------
  // 3. CARROSSEL DE MARCAS (LOOP INFINITO REAL + SPOTLIGHT ÚNICO)
  // --------------------------------------------------------
  const track = document.getElementById('brandsTrack');
  if (track) {
    // 1. Duplica os logos automaticamente para o loop de 0% a -50% ser contínuo e o HP passar no centro
    track.innerHTML += track.innerHTML;

    const brandItems = track.querySelectorAll('.brand-item');

    const updateActiveBrand = () => {
      const center = window.innerWidth / 2;
      let closestItem = null;
      let minDistance = Infinity;

      // 2. Encontra o ÚNICO logo mais próximo do centro exato da tela
      brandItems.forEach((item) => {
        const itemRect = item.getBoundingClientRect();
        const itemCenter = itemRect.left + itemRect.width / 2;
        const distance = Math.abs(center - itemCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestItem = item;
        }
      });

      // 3. Destaca exclusivamente o logo central
      brandItems.forEach((item) => {
        if (item === closestItem && minDistance < 85) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    };

    const animateBrands = () => {
      updateActiveBrand();
      requestAnimationFrame(animateBrands);
    };
    animateBrands();
  }

  // --------------------------------------------------------
  // 4. VANTAGENS: TROCA DE FOTO E SUBTEXTO NO HOVER
  // --------------------------------------------------------
  const advItems = document.querySelectorAll('.adv-item');
  const advFeaturedImg = document.getElementById('advFeaturedImg');
  const advOverlayTitle = document.getElementById('advOverlayTitle');
  const advOverlayDesc = document.getElementById('advOverlayDesc');

  if (advItems.length > 0) {
    advItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        advItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        const imgSrc = item.getAttribute('data-img');
        const title = item.getAttribute('data-title');
        const desc = item.getAttribute('data-desc');

        if (advFeaturedImg) {
          advFeaturedImg.style.opacity = '0.3';
          setTimeout(() => {
            advFeaturedImg.src = imgSrc;
            advFeaturedImg.style.opacity = '1';
          }, 140);
        }
        if (advOverlayTitle) advOverlayTitle.textContent = title;
        if (advOverlayDesc) advOverlayDesc.textContent = desc;
      });
    });
  }

  // --------------------------------------------------------
  // 5. ATENDIMENTO: PÍLULAS NO HOVER + DIFERENCIAIS + SVG
  // --------------------------------------------------------
  const isoSvgBox = document.getElementById('isoSvgBox');
  const methContentBox = document.getElementById('methContentBox');
  const methPills = document.querySelectorAll('.meth-pill');

  if (isoSvgBox && methContentBox && methPills.length > 0) {
    const methodologyData = {
      1: {
        badge: "SOLUÇÃO SINGULAR",
        title: "Diagnóstico & Solução Sob Medida",
        desc: "Tudo é feito de maneira personalizada de acordo com as necessidades operacionais e orçamentárias da sua empresa, identificando previamente gargalos e oportunidades de otimização.",
        features: [
          "Mapeamento integral do parque de equipamentos atual",
          "Adequação precisa aos fluxos de trabalho de cada equipe",
          "Eliminação de desperdícios e compras desnecessárias"
        ],
        svg: `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="150,30 270,100 150,170 30,100" stroke="#dc2626" stroke-width="2.5" fill="rgba(220,38,38,0.05)" class="iso-draw-line" />
          <polygon points="30,100 150,170 150,250 30,180" stroke="#dc2626" stroke-width="2" fill="rgba(15,23,42,0.05)" class="iso-draw-line" />
          <polygon points="270,100 150,170 150,250 270,180" stroke="#dc2626" stroke-width="2" fill="rgba(15,23,42,0.1)" class="iso-draw-line" />
          <circle cx="150" cy="100" r="32" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4" class="iso-draw-line"/>
          <line x1="172" y1="122" x2="205" y2="155" stroke="#dc2626" stroke-width="4" stroke-linecap="round" class="iso-draw-line"/>
          <circle cx="150" cy="100" r="10" fill="#dc2626"/>
        </svg>`
      },
            2: {
        badge: "EQUIPE & UX EXPERIÊNCIA",
        title: "Capacitação & Treinamento de Usuários",
        desc: "Profissionais técnicos capacitados para a implantação de sistemas e hardwares, oferecendo treinamento completo a todos os usuários sobre as funcionalidades dos equipamentos instalados.",
        features: [
          "Treinamento prático direto para os colaboradores",
          "Acompanhamento da curva de adoção operacional",
          "Menos dúvidas diárias e aumento comprovado de produtividade"
        ],
        svg: `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Base isométrica da estação de treinamento -->
          <polygon points="150,55 260,118 150,182 40,118" stroke="#dc2626" stroke-width="2" fill="rgba(220,38,38,0.04)" class="iso-draw-line"/>
          
          <!-- Lousa / Painel de Treinamento Isométrico -->
          <polygon points="85,60 175,110 175,175 85,125" stroke="#dc2626" stroke-width="2.5" fill="rgba(15,23,42,0.06)" class="iso-draw-line"/>
          <line x1="100" y1="85" x2="160" y2="120" stroke="#dc2626" stroke-width="2" stroke-linecap="round" class="iso-draw-line"/>
          <line x1="100" y1="102" x2="145" y2="128" stroke="#dc2626" stroke-width="2" stroke-linecap="round" class="iso-draw-line"/>
          <polyline points="100,122 118,110 135,125 160,105" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="iso-draw-line"/>
          
          <!-- Usuário / Instrutor (Avatar Isométrico) -->
          <circle cx="215" cy="115" r="14" stroke="#dc2626" stroke-width="2.5" fill="#ffffff" class="iso-draw-line"/>
          <path d="M195 155 C195 135, 235 135, 235 155" stroke="#dc2626" stroke-width="2.5" fill="rgba(220,38,38,0.15)" class="iso-draw-line"/>
          
          <!-- Usuário em Treinamento -->
          <circle cx="150" cy="195" r="12" stroke="#dc2626" stroke-width="2" fill="#ffffff" class="iso-draw-line"/>
          <path d="M132 230 C132 212, 168 212, 168 230" stroke="#dc2626" stroke-width="2" fill="rgba(15,23,42,0.08)" class="iso-draw-line"/>
          
          <!-- Selo de Capacitação / Sucesso -->
          <circle cx="230" cy="200" r="18" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" class="iso-draw-line"/>
          <polyline points="222 200 228 206 238 194" stroke="#22c55e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="iso-draw-line"/>
        </svg>`
      },
      3: {
        badge: "TECNOLOGIA MONITORADA",
        title: "Gestão Automatizada de Insumos & Relatórios",
        desc: "Total facilidade ao gestor de TI: relatórios de consumo e gestão monitorada em tempo real. Monitoramos o estoque e realizamos a reposição automática de toners e suprimentos sem necessidade de abertura de chamados.",
        features: [
          "Envio proativo de suprimentos antes de acabar",
          "Relatórios analíticos de bilhetagem e custos por setor",
          "Zero intervenções constantes da equipe interna de TI"
        ],
        svg: `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Plataforma do Equipamento -->
          <polygon points="150,45 265,110 150,175 35,110" stroke="#dc2626" stroke-width="2" fill="rgba(220,38,38,0.03)" class="iso-draw-line"/>
          
          <!-- Cartucho de Toner / Módulo de Insumo Isométrico -->
          <!-- Face Superior -->
          <polygon points="110,85 185,128 150,148 75,105" stroke="#dc2626" stroke-width="2.5" fill="rgba(220,38,38,0.2)" class="iso-draw-line"/>
          <!-- Face Lateral Esquerda -->
          <polygon points="75,105 150,148 150,215 75,172" stroke="#dc2626" stroke-width="2.5" fill="rgba(15,23,42,0.12)" class="iso-draw-line"/>
          <!-- Face Lateral Direita -->
          <polygon points="185,128 150,148 150,215 185,195" stroke="#dc2626" stroke-width="2.5" fill="#dc2626" class="iso-draw-line"/>
          
          <!-- Indicador de Nível de Insumo (Barras C, M, Y, K) -->
          <rect x="92" y="132" width="6" height="28" rx="2" fill="#38bdf8" />
          <rect x="103" y="138" width="6" height="22" rx="2" fill="#ec4899" />
          <rect x="114" y="144" width="6" height="16" rx="2" fill="#eab308" />
          <rect x="125" y="150" width="6" height="10" rx="2" fill="#0f172a" />
          
          <!-- Ondas de Telemetria / Monitoramento Inteligente -->
          <path d="M198 88 A 20 20 0 0 1 228 105" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round" class="iso-draw-line"/>
          <path d="M208 76 A 35 35 0 0 1 248 100" stroke="#dc2626" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3" class="iso-draw-line"/>
          <circle cx="185" cy="100" r="5" fill="#22c55e"/>
        </svg>`
      },
      4: {
        badge: "LOGÍSTICA ÁGIL",
        title: "Malha Logística Terrestre & Aérea",
        desc: "Parcerias consolidadas com transportadoras estratégicas via malha terrestre e aérea, garantindo entregas rápidas de suprimentos, peças e equipamentos em todo o território nacional.",
        features: [
          "Envio expresso para reposições emergenciais",
          "Rastreamento em tempo real de equipamentos e insumos",
          "Cobertura operacional ampla para filiais e matriz"
        ],
        svg: `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Malha de rota no solo -->
          <ellipse cx="150" cy="225" rx="100" ry="40" stroke="rgba(220,38,38,0.25)" stroke-width="1.5" stroke-dasharray="6 4" class="iso-draw-line"/>
          
          <!-- Caixa de Carga / Entrega Expressa Isométrica -->
          <!-- Topo da caixa -->
          <polygon points="150,110 205,142 150,174 95,142" stroke="#dc2626" stroke-width="2.5" fill="rgba(220,38,38,0.12)" class="iso-draw-line"/>
          <!-- Lado esquerdo -->
          <polygon points="95,142 150,174 150,230 95,198" stroke="#dc2626" stroke-width="2.5" fill="rgba(15,23,42,0.06)" class="iso-draw-line"/>
          <!-- Lado direito -->
          <polygon points="205,142 150,174 150,230 205,198" stroke="#dc2626" stroke-width="2.5" fill="rgba(220,38,38,0.25)" class="iso-draw-line"/>
          <!-- Fita de lacre da caixa -->
          <line x1="122" y1="126" x2="178" y2="158" stroke="#dc2626" stroke-width="3" class="iso-draw-line"/>
          
          <!-- Pin de GPS / Rastreamento na entrega -->
          <path d="M150 48 C136 48 125 59 125 73 C125 92 150 112 150 112 C150 112 175 92 175 73 C175 59 164 48 150 48 Z" stroke="#dc2626" stroke-width="2.5" fill="#ffffff" class="iso-draw-line"/>
          <circle cx="150" cy="72" r="7" fill="#dc2626"/>
          
          <!-- Silhueta Aérea / Rota Expressa (Avião de Carga) -->
          <path d="M220 50 L245 62 L235 66 L250 82 L242 85 L228 72 L218 76 L216 86 L210 88 L212 76 L200 80 L204 68 Z" fill="#0f172a" stroke="#dc2626" stroke-width="1.5" class="iso-draw-line"/>
        </svg>`
      },
      5: {
        badge: "SLA GARANTIDO",
        title: "Portal de Chamados & SLA de 4 Horas",
        desc: "Portal exclusivo para abertura ágil de chamados atípicos. Tempo médio de atendimento presencial de até 4 horas e resolução final em até 24 horas, incluindo substituição do equipamento se necessário.",
        features: [
          "SLA presencial de até 4 horas para ocorrências críticas",
          "Resolução ou troca de equipamento em até 24 horas",
          "Portal web direto e desburocratizado para chamados"
        ],
        svg: `<svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="150,30 270,100 150,170 30,100" stroke="#dc2626" stroke-width="2" fill="rgba(220,38,38,0.05)" class="iso-draw-line" />
          <path d="M150 70 L210 100 V160 C210 200 150 230 150 230 C150 230 90 200 90 160 V100 Z" stroke="#dc2626" stroke-width="3" fill="rgba(220,38,38,0.15)" class="iso-draw-line"/>
          <circle cx="150" cy="140" r="26" stroke="#22c55e" stroke-width="2.5" stroke-dasharray="4 3" class="iso-draw-line"/>
          <polyline points="150 126 150 140 160 146" stroke="#22c55e" stroke-width="3" stroke-linecap="round" class="iso-draw-line"/>
        </svg>`
      }
    };

    const renderMethodology = (step) => {
      const data = methodologyData[step];
      isoSvgBox.innerHTML = data.svg;
      methContentBox.innerHTML = `
        <span class="meth-step-badge">${data.badge}</span>
        <h3 class="meth-step-title">${data.title}</h3>
        <p class="meth-step-desc">${data.desc}</p>
        <div class="meth-features">
          ${data.features.map(f => `
            <div class="meth-feature-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              <span>${f}</span>
            </div>
          `).join('')}
        </div>
        <a href="contato.html" class="meth-btn">Solicitar Atendimento →</a>
      `;
    };

    renderMethodology(1);

    methPills.forEach(pill => {
      const activatePill = () => {
        methPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const step = pill.getAttribute('data-step');
        renderMethodology(step);
      };

      pill.addEventListener('mouseenter', activatePill);
      pill.addEventListener('click', activatePill);
    });
  }

  // --------------------------------------------------------
  // 6. CARREGAMENTO DINÂMICO DO FOOTER
  // --------------------------------------------------------
  const footerContainer = document.getElementById('footer-container');
  if (footerContainer) {
    fetch('footer.html')
      .then(r => r.text())
      .then(html => { footerContainer.innerHTML = html; })
      .catch(() => {});
  }

    /* ========================================================
       CARROSSEL DE VÍDEOS ESTILO STORIES - WIDESCREEN
       ======================================================== */
    const storySlides = document.querySelectorAll('.story-slide');
    const progressBarsContainer = document.getElementById('storyProgressBars');
    const storyPrevBtn = document.getElementById('storyPrevBtn');
    const storyNextBtn = document.getElementById('storyNextBtn');
    const storyFrame = document.getElementById('storyFrame');

    if (storySlides.length > 0 && progressBarsContainer) {
      // 1. Gera as barrinhas automaticamente
      progressBarsContainer.innerHTML = '';
      storySlides.forEach((_, idx) => {
        const bar = document.createElement('div');
        bar.className = 'story-bar';
        bar.innerHTML = '<div class="story-bar-fill"></div>';
        // Permite clicar na barrinha para ir direto para o vídeo
        bar.addEventListener('click', () => activateStory(idx));
        progressBarsContainer.appendChild(bar);
      });

      const storyBarFills = progressBarsContainer.querySelectorAll('.story-bar-fill');
      let currentStory = 0;
      const totalStories = storySlides.length;

      function activateStory(index) {
        storySlides.forEach((slide, i) => {
          const vid = slide.querySelector('video');
          if (vid) {
            vid.pause();
            vid.currentTime = 0;
          }
          slide.classList.toggle('active', i === index);

          if (i < index) {
            storyBarFills[i].style.width = '100%';
          } else if (i > index) {
            storyBarFills[i].style.width = '0%';
          }
        });

        currentStory = index;
        const activeVideo = storySlides[currentStory].querySelector('video');
        
        if (activeVideo) {
          activeVideo.play().catch(() => {
            activeVideo.muted = true;
            activeVideo.play();
          });

          activeVideo.ontimeupdate = () => {
            if (activeVideo.duration) {
              const pct = (activeVideo.currentTime / activeVideo.duration) * 100;
              storyBarFills[currentStory].style.width = `${pct}%`;
            }
          };

          activeVideo.onended = () => {
            nextStory();
          };
        }
      }

      function nextStory() {
        let nextIndex = (currentStory + 1) % totalStories;
        activateStory(nextIndex);
      }

      function prevStory() {
        let prevIndex = (currentStory - 1 + totalStories) % totalStories;
        activateStory(prevIndex);
      }

      if (storyNextBtn) storyNextBtn.addEventListener('click', nextStory);
      if (storyPrevBtn) storyPrevBtn.addEventListener('click', prevStory);

      // Pausa o vídeo se o usuário passar o mouse por cima (para ler ou ver detalhes)
      if (storyFrame) {
        storyFrame.addEventListener('mouseenter', () => {
          const activeVideo = storySlides[currentStory].querySelector('video');
          if (activeVideo) activeVideo.pause();
        });
        storyFrame.addEventListener('mouseleave', () => {
          const activeVideo = storySlides[currentStory].querySelector('video');
          if (activeVideo) activeVideo.play().catch(() => {});
        });
      }

      activateStory(0);
    }

});

/* =========================================================
   Toque nos cartões de segmento (mobile)
   No desktop o popover abre no hover (CSS); no celular o
   toque alterna .is-open e a informação abre dentro do
   cartão. Inofensivo no desktop: só age até 768px.
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {
  var segCards = document.querySelectorAll('.seg-card');
  if (!segCards.length) return;
  segCards.forEach(function (card) {
    card.setAttribute('role', 'button');
    card.setAttribute('aria-expanded', 'false');
    card.addEventListener('click', function (e) {
      if (window.innerWidth > 768) return;
      if (e.target.closest('a')) return; /* link "Consultar solução" navega normal */
      var wasOpen = card.classList.contains('is-open');
      segCards.forEach(function (c) {
        c.classList.remove('is-open');
        c.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        card.classList.add('is-open');
        card.setAttribute('aria-expanded', 'true');
      }
    });
  });
});
