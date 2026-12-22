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
          <polygon points="150,40 260,105 150,170 40,105" stroke="#dc2626" stroke-width="2" fill="rgba(220,38,38,0.05)" class="iso-draw-line"/>
          <polygon points="100,120 180,75 220,95 140,140" stroke="#dc2626" stroke-width="2" fill="#0f172a" class="iso-draw-line"/>
          <polygon points="140,140 220,95 220,105 140,150" stroke="#dc2626" stroke-width="2" fill="#dc2626" class="iso-draw-line"/>
          <circle cx="150" cy="180" r="25" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 5" class="iso-draw-line"/>
          <path d="M140 180 L148 188 L162 172" stroke="#22c55e" stroke-width="3" stroke-linecap="round" class="iso-draw-line"/>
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
          <polygon points="150,30 270,100 150,170 30,100" stroke="#dc2626" stroke-width="2" fill="rgba(220,38,38,0.03)" class="iso-draw-line" />
          <polygon points="80,120 110,105 110,170 80,185" stroke="#dc2626" stroke-width="2" fill="rgba(220,38,38,0.2)" class="iso-draw-line"/>
          <polygon points="135,90 165,75 165,170 135,185" stroke="#dc2626" stroke-width="2.5" fill="rgba(220,38,38,0.4)" class="iso-draw-line"/>
          <polygon points="190,60 220,45 220,170 190,185" stroke="#dc2626" stroke-width="3" fill="#dc2626" class="iso-draw-line"/>
          <line x1="95" y1="112" x2="205" y2="52" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4 4" class="iso-draw-line"/>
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
          <line x1="30" y1="210" x2="150" y2="280" stroke="rgba(220,38,38,0.2)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <line x1="150" y1="280" x2="270" y2="210" stroke="rgba(220,38,38,0.2)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <polygon points="50,110 170,40 170,140 50,210" stroke="#dc2626" stroke-width="2.5" fill="rgba(220,38,38,0.08)" class="iso-draw-line"/>
          <polygon points="170,40 230,75 230,175 170,140" stroke="#dc2626" stroke-width="2" fill="rgba(15,23,42,0.1)" class="iso-draw-line"/>
          <polygon points="170,140 210,165 210,210 170,185" stroke="#dc2626" stroke-width="2" fill="rgba(220,38,38,0.15)" class="iso-draw-line"/>
          <polygon points="210,165 240,148 240,192 210,210" stroke="#dc2626" stroke-width="2" fill="rgba(220,38,38,0.25)" class="iso-draw-line"/>
          <ellipse cx="85" cy="225" rx="14" ry="9" stroke="#dc2626" stroke-width="2" fill="#0f172a" class="iso-draw-line"/>
          <ellipse cx="145" cy="190" rx="14" ry="9" stroke="#dc2626" stroke-width="2" fill="#0f172a" class="iso-draw-line"/>
          <ellipse cx="215" cy="215" rx="14" ry="9" stroke="#dc2626" stroke-width="2" fill="#0f172a" class="iso-draw-line"/>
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
